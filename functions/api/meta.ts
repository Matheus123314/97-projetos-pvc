import { tracking } from '../../src/config/tracking'

type Context = { request: Request; env: { META_CAPI_TOKEN?: string } }

export async function onRequestPost({ request, env }: Context) {
  const origin = new URL(request.url).origin
  const { headers } = request
  if (headers.get('Origin') !== origin) return new Response(null, { status: 403 })
  if (headers.get('Content-Type') !== 'application/json') return new Response(null, { status: 415 })
  if (Number(headers.get('Content-Length')) > 512) return new Response(null, { status: 413 })
  const event = await request.json<{ name: string; id: string }>().catch(() => null)
  if (!event || !tracking.metaEvents.some(name => name === event.name) ||
      typeof event.id !== 'string' || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(event.id)) {
    return new Response(null, { status: 400 })
  }
  if (!env.META_CAPI_TOKEN || !tracking.metaPixelId) return new Response(null, { status: 503 })

  const cookies = headers.get('Cookie') || ''
  const fbp = cookies.match(/(?:^|;\s*)_fbp=(fb\.\d+\.\d+\.\d+)/)?.[1]
  const fbc = cookies.match(/(?:^|;\s*)_fbc=(fb\.\d+\.\d+\.[\w-]+)/)?.[1]
  const referrer = headers.get('Referer')
  const clickId = referrer?.startsWith(origin + '/') ? new URL(referrer).searchParams.get('fbclid') : null
  const data = [{
    event_name: event.name,
    event_id: event.id,
    event_time: Math.floor(Date.now() / 1000),
    event_source_url: origin + '/',
    action_source: 'website',
    user_data: {
      client_ip_address: headers.get('CF-Connecting-IP'),
      client_user_agent: headers.get('User-Agent'),
      fbp,
      fbc: clickId && /^[\w-]{1,500}$/.test(clickId) && !fbc?.endsWith('.' + clickId)
        ? 'fb.1.' + Date.now() + '.' + clickId : fbc,
    },
  }]

  let upstream = 0
  try {
    const response = await fetch('https://graph.facebook.com/v25.0/' + tracking.metaPixelId + '/events', {
      method: 'POST',
      headers: { Accept: 'application/json', 'User-Agent': 'MetaConversions/1.0' },
      body: new URLSearchParams({ data: JSON.stringify(data), access_token: env.META_CAPI_TOKEN }),
      redirect: 'manual',
    })
    upstream = response.status
    const result = await response.json<{ events_received?: number; error?: { code?: number } }>()
    if (response.ok && result.events_received === 1) return new Response(null, { status: 204 })
    const code = result.error?.code
    console.warn('Meta CAPI', response.status, code)
    if (typeof code === 'number') {
      return new Response(null, { status: 502, headers: { 'X-Meta-Error-Code': String(code) } })
    }
  } catch {
    console.warn('Falha de comunicação com a Meta')
  }
  return new Response(null, { status: 502, headers: { 'X-Upstream-Status': String(upstream) } })
}

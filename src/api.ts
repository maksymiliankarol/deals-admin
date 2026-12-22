const { API_URL, ADMIN_KEY } = process.env

export const post = async (path: string, body: unknown) => {
  if (!API_URL || !ADMIN_KEY) throw new Error('Set API_URL and ADMIN_KEY in your env file')

  const res = await fetch(new URL(path, API_URL), {
    method: 'POST',
    headers: {
      authorization: `Bearer ${ADMIN_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(30_000),
  })

  if (!res.ok) throw new Error(`${res.status}: ${await res.text()}`)
  return res.json()
}

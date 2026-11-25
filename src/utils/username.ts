export function normalizeUsername(value: string) {
  return value.trim().replace(/^@/, '')
}

export function isValidUsername(value: string) {
  return /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(value)
}

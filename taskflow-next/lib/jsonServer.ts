/** json-server v0 renvoie un tableau ; v1 renvoie { value, Count }. */
export function unwrapJsonServerList<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data
  if (
    data &&
    typeof data === 'object' &&
    'value' in data &&
    Array.isArray((data as { value: unknown }).value)
  ) {
    return (data as { value: T[] }).value
  }
  return []
}

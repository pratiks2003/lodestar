/**
 * Safely parse a string as a decimal integer.
 * Throws if the result is NaN.
 */
export function parseQueryStringInt(name: string, value: string): number {
  const n = parseInt(value, 10);
  if (Number.isNaN(n)) {
    throw new Error(`Query parameter '${name}' must be an integer, got '${value}'`);
  }
  return n;
}

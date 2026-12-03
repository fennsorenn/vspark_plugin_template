/** Pure logic lives in plain modules like this one, so it is unit-testable
 *  without vspark. */
export function formatGreeting(name: unknown): string {
  const n = typeof name === 'string' ? name.trim() : '';
  return n ? `Hello, ${n}!` : 'Hello!';
}

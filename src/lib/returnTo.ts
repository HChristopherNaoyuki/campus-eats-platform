/**
 * Resolves an internal route saved by an authentication redirect.
 * External origins and malformed values are rejected to prevent open redirects.
 */
export function getSafeReturnPath(state: unknown, fallback: string): string
{
  if (!state || typeof state !== "object" || !("from" in state))
  {
    return fallback;
  }

  const destination = (state as { from?: unknown }).from;

  if (
    typeof destination !== "string" ||
    !destination.startsWith("/") ||
    destination.startsWith("//")
  )
  {
    return fallback;
  }

  try
  {
    const parsed = new URL(destination, "https://campus-eats.invalid");

    if (parsed.origin !== "https://campus-eats.invalid")
    {
      return fallback;
    }

    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  }
  catch
  {
    return fallback;
  }
}
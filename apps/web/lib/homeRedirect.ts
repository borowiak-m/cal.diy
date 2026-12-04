// Single safe path segment. Dots are excluded outright: the guard must reject
// hostname-looking values ("evil.com") and browsers normalize "." / ".." to "/",
// which would loop the redirect back to this page — and a dot-free allowlist is
// the only rule that cannot confuse a hostname for a username.
const SAFE_USERNAME = /^[A-Za-z0-9_-]+$/;

/**
 * Resolves where logged-out visitors landing on "/" are sent.
 *
 * A valid HOME_USERNAME points them at that user's public booking profile
 * (the services front page); anything else falls back to the login page.
 * The validation doubles as an open-redirect guard for `redirect()`.
 */
export function getLoggedOutHomeRedirect(homeUsername: string | undefined | null): string {
  const username = homeUsername?.trim() ?? "";
  if (!SAFE_USERNAME.test(username)) return "/auth/login";
  return `/${username}`;
}

/**
 * Decision for the proxy layer (the only layer that sees runtime env —
 * Server Components get a build-time env snapshot). Returns the redirect
 * target, or null when the request should pass through to the page:
 *
 * - visitors with a session cookie always pass through — the page runs the
 *   real getServerSession check (logged-in/onboarding flow untouched)
 * - without a configured HOME_USERNAME the page falls back to /auth/login
 */
export function resolveLoggedOutHomeTarget(
  hasSessionCookie: boolean,
  homeUsername: string | undefined
): string | null {
  if (hasSessionCookie) return null;
  const target = getLoggedOutHomeRedirect(homeUsername);
  return target === "/auth/login" ? null : target;
}

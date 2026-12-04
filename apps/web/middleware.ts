import process from "node:process";
import { getLoggedOutHomeRedirect } from "@lib/homeRedirect";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const SESSION_COOKIES = ["next-auth.session-token", "__Secure-next-auth.session-token"];

export function resolveLoggedOutHomeTarget(
  hasSessionCookie: boolean,
  homeUsername: string | undefined
): string | null {
  if (hasSessionCookie) return null;
  const target = getLoggedOutHomeRedirect(homeUsername);
  return target === "/auth/login" ? null : target;
}

export function middleware(request: NextRequest) {
  const hasSessionCookie = SESSION_COOKIES.some((name) => request.cookies.has(name));
  const target = resolveLoggedOutHomeTarget(hasSessionCookie, process.env.HOME_USERNAME);
  if (!target) return NextResponse.next();
  return NextResponse.redirect(new URL(target, request.url));
}

export const config = {
  matcher: "/",
};

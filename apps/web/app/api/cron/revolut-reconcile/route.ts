import { handleReconcileRequest } from "@calcom/app-store/revolutpayment/api/reconcile";
import { defaultResponderForAppDir } from "@calcom/web/app/api/defaultResponderForAppDir";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/**
 * Cron webhook
 * Self-heals paid Revolut bookings whose success webhook never arrived (spec §4.5).
 * Also invoked by a host cron — keep the URL path stable.
 *
 * @param request
 * @returns
 */
async function handler(request: NextRequest) {
  const { status, body } = await handleReconcileRequest(
    request.method,
    request.headers.get("authorization") ?? undefined
  );
  if (body === null) return new NextResponse(null, { status });
  return NextResponse.json(body, { status });
}

export const GET = defaultResponderForAppDir(handler);
export const POST = defaultResponderForAppDir(handler);

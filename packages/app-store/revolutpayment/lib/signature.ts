import { createHmac, timingSafeEqual } from "node:crypto";

type HeaderValue = string | string[] | undefined;

const SIGNATURE_VERSION = "v1";
const TIMESTAMP_TOLERANCE_MS = 5 * 60 * 1000;

function firstHeader(value: HeaderValue): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

function joinedHeader(value: HeaderValue): string | undefined {
  if (Array.isArray(value)) return value.join(",");
  return value;
}

function signatureMatches(candidate: string, expected: string): boolean {
  if (candidate.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(candidate, "utf8"), Buffer.from(expected, "utf8"));
}

function computeExpectedSignature(secret: string, rawPayload: string, timestamp: string): string {
  const payloadToSign = `${SIGNATURE_VERSION}.${timestamp}.${rawPayload}`;
  return `${SIGNATURE_VERSION}=${createHmac("sha256", secret).update(payloadToSign, "utf8").digest("hex")}`;
}

export type { HeaderValue };

export type SignatureCheckResult =
  | { valid: true }
  | {
      valid: false;
      reason:
        | "missing-timestamp"
        | "invalid-timestamp"
        | "stale-timestamp"
        | "missing-signature"
        | "signature-mismatch";
    };

export function checkRevolutSignature(params: {
  rawPayload: string;
  timestamp: HeaderValue;
  signature: HeaderValue;
  secret: string;
  nowMs?: number;
}): SignatureCheckResult {
  const timestamp = firstHeader(params.timestamp);
  if (!timestamp) {
    return { valid: false, reason: "missing-timestamp" };
  }

  const timestampMs = Number(timestamp);
  if (!Number.isFinite(timestampMs)) {
    return { valid: false, reason: "invalid-timestamp" };
  }

  const nowMs = params.nowMs ?? Date.now();
  if (Math.abs(nowMs - timestampMs) > TIMESTAMP_TOLERANCE_MS) {
    return { valid: false, reason: "stale-timestamp" };
  }

  const signatureHeader = joinedHeader(params.signature);
  if (!signatureHeader) {
    return { valid: false, reason: "missing-signature" };
  }

  const expected = computeExpectedSignature(params.secret, params.rawPayload, timestamp);
  const candidates = signatureHeader
    .split(",")
    .map((candidate) => candidate.trim())
    .filter(Boolean);

  if (!candidates.some((candidate) => signatureMatches(candidate, expected))) {
    return { valid: false, reason: "signature-mismatch" };
  }

  return { valid: true };
}

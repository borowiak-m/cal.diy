import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { checkRevolutSignature } from "../lib/signature";

const secret = "wsk_r59a4HfWVAKycbCaNO1RvgCJec02gRd8";
const rawPayload = '{"event": "ORDER_COMPLETED","order_id": "9fc01989-3f61-4484-a5d9-ffe768531be9"}';
const nowMs = 1683650202360;

function sign(payload: string, timestamp: string, key = secret): string {
  return `v1=${createHmac("sha256", key).update(`v1.${timestamp}.${payload}`, "utf8").digest("hex")}`;
}

const timestamp = String(nowMs);
const validSignature = sign(rawPayload, timestamp);

describe("checkRevolutSignature", () => {
  it("accepts a signature computed over v1.timestamp.rawPayload", () => {
    expect(
      checkRevolutSignature({ rawPayload, timestamp, signature: validSignature, secret, nowMs })
    ).toEqual({ valid: true });
  });

  it("matches the reference algorithm against a fixed vector", () => {
    const fixed = checkRevolutSignature({
      rawPayload,
      timestamp,
      signature: "v1=51843bab8dfae0a5e127842e04b126b6fe8cef441c4a835900b7a8ba60551fdb",
      secret,
      nowMs,
    });
    expect(fixed).toEqual({ valid: true });
  });

  it("rejects a payload that was altered after signing", () => {
    const altered = rawPayload.replace("ORDER_COMPLETED", "ORDER_CANCELLED");
    expect(
      checkRevolutSignature({ rawPayload: altered, timestamp, signature: validSignature, secret, nowMs })
    ).toEqual({ valid: false, reason: "signature-mismatch" });
  });

  it("rejects a signature computed with a different secret", () => {
    const forged = sign(rawPayload, timestamp, "wsk_attacker");
    expect(checkRevolutSignature({ rawPayload, timestamp, signature: forged, secret, nowMs })).toEqual({
      valid: false,
      reason: "signature-mismatch",
    });
  });

  it("accepts any of the multiple signatures sent during secret rotation", () => {
    const rotated = `${sign(rawPayload, timestamp, "wsk_old")},${validSignature}`;
    expect(checkRevolutSignature({ rawPayload, timestamp, signature: rotated, secret, nowMs })).toEqual({
      valid: true,
    });
  });

  it("rejects when none of the rotation signatures match", () => {
    const rotated = `${sign(rawPayload, timestamp, "wsk_old")},${sign(rawPayload, timestamp, "wsk_other")}`;
    expect(checkRevolutSignature({ rawPayload, timestamp, signature: rotated, secret, nowMs })).toEqual({
      valid: false,
      reason: "signature-mismatch",
    });
  });

  it("accepts signatures arriving as string arrays (duplicate headers)", () => {
    expect(
      checkRevolutSignature({
        rawPayload,
        timestamp: [timestamp],
        signature: [validSignature],
        secret,
        nowMs,
      })
    ).toEqual({ valid: true });
  });

  it("rejects timestamps outside the 5 minute replay window in both directions", () => {
    const signed = sign(rawPayload, timestamp);
    const tooOld = checkRevolutSignature({
      rawPayload,
      timestamp,
      signature: signed,
      secret,
      nowMs: nowMs + 5 * 60 * 1000 + 1,
    });
    const tooNew = checkRevolutSignature({
      rawPayload,
      timestamp,
      signature: signed,
      secret,
      nowMs: nowMs - 5 * 60 * 1000 - 1,
    });
    expect(tooOld).toEqual({ valid: false, reason: "stale-timestamp" });
    expect(tooNew).toEqual({ valid: false, reason: "stale-timestamp" });
  });

  it("accepts timestamps exactly at the 5 minute boundary", () => {
    expect(
      checkRevolutSignature({
        rawPayload,
        timestamp,
        signature: validSignature,
        secret,
        nowMs: nowMs + 5 * 60 * 1000,
      })
    ).toEqual({ valid: true });
  });

  it("rejects missing or non-numeric timestamps", () => {
    expect(
      checkRevolutSignature({ rawPayload, timestamp: undefined, signature: validSignature, secret, nowMs })
    ).toEqual({
      valid: false,
      reason: "missing-timestamp",
    });
    expect(
      checkRevolutSignature({ rawPayload, timestamp: "yesterday", signature: validSignature, secret, nowMs })
    ).toEqual({ valid: false, reason: "invalid-timestamp" });
  });

  it("rejects a missing signature header", () => {
    expect(checkRevolutSignature({ rawPayload, timestamp, signature: undefined, secret, nowMs })).toEqual({
      valid: false,
      reason: "missing-signature",
    });
  });
});

import { RefundPolicy } from "@calcom/lib/payment/types";
import { describe, expect, it } from "vitest";
import { appDataSchema, appKeysSchema } from "../zod";

describe("revolutpayment zod", () => {
  it("accepts a complete credential key set", () => {
    expect(
      appKeysSchema.parse({
        secretKey: "secret_abc",
        publicKey: "public_xyz",
        environment: "sandbox",
      })
    ).toEqual({
      secretKey: "secret_abc",
      publicKey: "public_xyz",
      environment: "sandbox",
    });
  });

  it("accepts an optional webhook secret and live environment", () => {
    const keys = appKeysSchema.parse({
      secretKey: "secret_abc",
      publicKey: "public_xyz",
      environment: "live",
      webhookSecret: "whsec_1",
    });
    expect(keys.webhookSecret).toBe("whsec_1");
  });

  it.each([
    { secretKey: "", publicKey: "public_xyz", environment: "sandbox" },
    { secretKey: "secret_abc", publicKey: "", environment: "sandbox" },
    { secretKey: "secret_abc", publicKey: "public_xyz", environment: "staging" },
    { secretKey: "secret_abc", publicKey: "public_xyz" },
    {},
  ])("rejects invalid credential key sets: %j", (keys) => {
    expect(() => appKeysSchema.parse(keys)).toThrow();
  });

  it("parses event type app data as getPaymentAppData expects it", () => {
    const appData = appDataSchema.parse({
      enabled: true,
      price: 4900,
      currency: "EUR",
      paymentOption: "ON_BOOKING",
      refundPolicy: RefundPolicy.DAYS,
      refundDaysCount: 2,
      refundCountCalendarDays: true,
    });
    expect(appData).toEqual({
      enabled: true,
      price: 4900,
      currency: "EUR",
      paymentOption: "ON_BOOKING",
      refundPolicy: RefundPolicy.DAYS,
      refundDaysCount: 2,
      refundCountCalendarDays: true,
    });
  });

  it("keeps price and currency required so a gated event type is never price-less", () => {
    expect(() => appDataSchema.parse({ enabled: true })).toThrow();
  });
});

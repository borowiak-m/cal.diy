import { describe, expect, it } from "vitest";
import { WEBSITE_URL } from "../constants";
import { createPaymentLink } from "./createPaymentLink";

describe("createPaymentLink", () => {
  it("builds an absolute link to the booker's payment page with booker context", () => {
    expect(
      createPaymentLink({
        paymentUid: "pay-1",
        name: "Guest Name",
        email: "guest@example.com",
        date: "2026-12-10T10:00:00.000Z",
      })
    ).toBe(
      `${WEBSITE_URL}/payment/pay-1?date=2026-12-10T10%3A00%3A00.000Z&name=Guest%20Name&email=guest%40example.com`
    );
  });

  it("keeps every context key in the query, empty when not provided", () => {
    expect(createPaymentLink({ paymentUid: "pay-1", name: "Guest" })).toBe(
      `${WEBSITE_URL}/payment/pay-1?date=&name=Guest&email=`
    );
  });

  it("builds relative links on request", () => {
    expect(createPaymentLink({ paymentUid: "pay-1", absolute: false })).toBe(
      "/payment/pay-1?date=&name=&email="
    );
  });
});

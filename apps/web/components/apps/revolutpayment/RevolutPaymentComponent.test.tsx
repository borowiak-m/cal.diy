import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RevolutPaymentComponent } from "./RevolutPaymentComponent";

vi.mock("@calcom/lib/hooks/useLocale", () => ({
  useLocale: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        pay_now: "Pay now",
        something_went_wrong: "Something went wrong.",
      };
      return translations[key] ?? key;
    },
    i18n: { language: "en" },
  }),
}));

describe("RevolutPaymentComponent", () => {
  it("offers the Revolut checkout as the pay action", () => {
    render(
      <RevolutPaymentComponent
        payment={{ data: { checkout_url: "https://checkout.revolut.com/payment-link/tok-1" } }}
      />
    );

    const payLink = screen.getByRole("link", { name: "Pay now" });
    expect(payLink).toHaveAttribute("href", "https://checkout.revolut.com/payment-link/tok-1");
  });

  it("shows an error instead of a dead pay button when the checkout url is missing", () => {
    render(<RevolutPaymentComponent payment={{ data: { orderId: "ord-1" } }} />);

    expect(screen.getByText("Something went wrong.")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("rejects malformed checkout urls", () => {
    render(<RevolutPaymentComponent payment={{ data: { checkout_url: "not a url" } }} />);

    expect(screen.getByText("Something went wrong.")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("handles absent payment data", () => {
    render(<RevolutPaymentComponent payment={{ data: null }} />);

    expect(screen.getByText("Something went wrong.")).toBeInTheDocument();
  });
});

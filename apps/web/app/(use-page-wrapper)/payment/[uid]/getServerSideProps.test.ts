import { getServerSession } from "@calcom/features/auth/lib/getServerSession";
import { shouldHideBrandingForEvent } from "@calcom/features/profile/lib/hideBranding";
import prisma from "@calcom/prisma";
import { paymentDataSelect } from "@calcom/prisma/selects/payment";
import type { GetServerSidePropsContext } from "next";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getServerSideProps } from "./getServerSideProps";

vi.mock("@calcom/prisma", () => ({
  default: {
    payment: {
      findUnique: vi.fn(),
    },
  },
}));

vi.mock("@calcom/features/auth/lib/getServerSession", () => ({
  getServerSession: vi.fn().mockResolvedValue(null),
}));

vi.mock("@calcom/features/profile/lib/hideBranding", () => ({
  shouldHideBrandingForEvent: vi.fn().mockResolvedValue(false),
}));

const mockedPrisma = prisma as unknown as {
  payment: { findUnique: ReturnType<typeof vi.fn> };
};

const paymentRow = {
  id: 7,
  data: { checkout_url: "https://checkout.revolut.com/payment-link/tok-1", orderId: "ord-1" },
  success: false,
  uid: "payment-uid",
  refunded: false,
  bookingId: 11,
  appId: "revolutpayment",
  amount: 4900,
  currency: "EUR",
  paymentOption: "ON_BOOKING",
  booking: {
    id: 11,
    uid: "booking-uid",
    paid: false,
    description: null,
    title: "60 min meeting",
    startTime: new Date("2026-12-10T10:00:00.000Z"),
    endTime: new Date("2026-12-10T11:00:00.000Z"),
    responses: null,
    user: { name: "Host", timeZone: "Europe/Warsaw" },
    attendees: [],
    eventTypeId: 1,
    location: "https://meet.example.com/room",
    status: "PENDING",
    rejectionReason: null,
    cancellationReason: null,
    eventType: {
      id: 1,
      title: "60 min meeting",
      description: null,
      length: 60,
      eventName: "meeting",
      requiresConfirmation: false,
      userId: 3,
      metadata: null,
      users: [{ id: 3, name: "Host", username: "host", hideBranding: false, theme: null }],
      team: null,
      price: 4900,
      currency: "EUR",
      successRedirectUrl: null,
      forwardParamsSuccessRedirect: null,
    },
  },
};

function context(uid: string): GetServerSidePropsContext {
  return { query: { uid }, req: {} } as unknown as GetServerSidePropsContext;
}

describe("payment page getServerSideProps", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedPrisma.payment.findUnique.mockResolvedValue(paymentRow);
    vi.mocked(getServerSession).mockResolvedValue(null);
    vi.mocked(shouldHideBrandingForEvent).mockResolvedValue(false);
  });

  it("loads the payment through a select (never an include) keyed by uid", async () => {
    await getServerSideProps(context("payment-uid"));

    expect(mockedPrisma.payment.findUnique).toHaveBeenCalledWith({
      where: { uid: "payment-uid" },
      select: paymentDataSelect,
    });
  });

  it("returns the full page props for a pending unpaid payment", async () => {
    const result = await getServerSideProps(context("payment-uid"));

    if (!("props" in result) || !result.props) {
      throw new Error(`expected props, got ${JSON.stringify(result)}`);
    }
    expect(result.props.payment).toMatchObject({
      id: 7,
      appId: "revolutpayment",
      amount: 4900,
      currency: "EUR",
      success: false,
      data: { checkout_url: "https://checkout.revolut.com/payment-link/tok-1", orderId: "ord-1" },
    });
    expect(result.props.booking).toMatchObject({
      uid: "booking-uid",
      paid: false,
      status: "PENDING",
      startTime: "Thu Dec 10 2026 10:00:00 GMT+0000 (Coordinated Universal Time)",
    });
    expect(typeof result.props.booking.startTime).toBe("string");
    expect(result.props.eventType.metadata).toBeNull();
    expect(result.props.profile).toEqual({ name: "Host", theme: null, hideBranding: false });
    expect(shouldHideBrandingForEvent).toHaveBeenCalled();
  });

  it("404s when the payment uid does not exist", async () => {
    mockedPrisma.payment.findUnique.mockResolvedValue(null);

    await expect(getServerSideProps(context("missing"))).resolves.toEqual({ notFound: true });
  });

  it("404s when the booking lost its event type", async () => {
    mockedPrisma.payment.findUnique.mockResolvedValue({
      ...paymentRow,
      booking: { ...paymentRow.booking, eventType: null },
    });

    await expect(getServerSideProps(context("payment-uid"))).resolves.toEqual({ notFound: true });
  });

  it("redirects cancelled bookings to their booking page instead of the payment page", async () => {
    mockedPrisma.payment.findUnique.mockResolvedValue({
      ...paymentRow,
      booking: { ...paymentRow.booking, status: "CANCELLED" },
    });

    await expect(getServerSideProps(context("payment-uid"))).resolves.toEqual({
      redirect: { destination: "/booking/booking-uid", permanent: false },
    });
  });
});

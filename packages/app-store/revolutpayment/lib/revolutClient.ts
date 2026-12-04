import type z from "zod";
import type { appKeysSchema } from "../zod";
import { REVOLUT_API_VERSION, REVOLUT_MERCHANT_API_BASE } from "./constants";

function baseUrl(environment: RevolutCredentials["environment"]): string {
  return REVOLUT_MERCHANT_API_BASE[environment];
}

async function request<T>(credentials: RevolutCredentials, path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${baseUrl(credentials.environment)}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${credentials.secretKey}`,
      "Revolut-Api-Version": REVOLUT_API_VERSION,
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`Revolut API ${init?.method ?? "GET"} ${path} failed: HTTP ${response.status} ${body}`);
  }

  return (await response.json()) as T;
}

export type RevolutCredentials = z.infer<typeof appKeysSchema>;

export type RevolutOrder = {
  id: string;
  token: string;
  state: string;
  checkout_url?: string;
  amount: number;
  currency: string;
  outstanding_amount?: number;
  capture_mode?: string;
};

export type CreateOrderInput = {
  amount: number;
  currency: string;
  description?: string;
  customer?: { email?: string };
  redirect_url?: string;
  merchant_order_data?: { reference?: string };
  expire_pending_after?: string;
};

export type RefundOrderInput = {
  amount: number;
  currency: string;
  merchant_order_data?: { reference?: string };
  description?: string;
};

export async function createRevolutOrder(
  credentials: RevolutCredentials,
  order: CreateOrderInput
): Promise<RevolutOrder> {
  return request<RevolutOrder>(credentials, "/api/orders", {
    method: "POST",
    body: JSON.stringify(order),
  });
}

export async function refundRevolutOrder(
  credentials: RevolutCredentials,
  orderId: string,
  refund: RefundOrderInput
): Promise<RevolutOrder> {
  return request<RevolutOrder>(credentials, `/api/orders/${orderId}/refund`, {
    method: "POST",
    body: JSON.stringify(refund),
  });
}

export async function getRevolutOrder(
  credentials: RevolutCredentials,
  orderId: string
): Promise<RevolutOrder> {
  return request<RevolutOrder>(credentials, `/api/orders/${orderId}`);
}

export async function cancelRevolutOrder(
  credentials: RevolutCredentials,
  orderId: string
): Promise<RevolutOrder> {
  return request<RevolutOrder>(credentials, `/api/orders/${orderId}/cancel`, {
    method: "POST",
  });
}

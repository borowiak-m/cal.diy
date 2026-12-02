import { describe, expect, it } from "vitest";
import { getLoggedOutHomeRedirect } from "./homeRedirect";

describe("getLoggedOutHomeRedirect", () => {
  it("falls back to /auth/login when unset or blank", () => {
    expect(getLoggedOutHomeRedirect(undefined)).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect(null)).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect("")).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect("   ")).toBe("/auth/login");
  });

  it("redirects a valid username to its profile page", () => {
    expect(getLoggedOutHomeRedirect("mariusz")).toBe("/mariusz");
    expect(getLoggedOutHomeRedirect("user_1-a")).toBe("/user_1-a");
  });

  it("trims surrounding whitespace before validating", () => {
    expect(getLoggedOutHomeRedirect(" mariusz ")).toBe("/mariusz");
  });

  it("rejects values that are not a single safe path segment", () => {
    expect(getLoggedOutHomeRedirect("//evil.com")).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect("a/b")).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect("x:y")).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect("evil.com")).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect("has space")).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect("a\\b")).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect("a%2fb")).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect("user@host")).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect("mariusz.dev")).toBe("/auth/login");
  });

  it("rejects all-dot values that browsers would normalize to /", () => {
    expect(getLoggedOutHomeRedirect("..")).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect(".")).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect("...")).toBe("/auth/login");
    expect(getLoggedOutHomeRedirect(" .. ")).toBe("/auth/login");
  });
});

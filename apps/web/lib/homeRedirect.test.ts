import { describe, expect, it } from "vitest";
import { getLoggedOutHomeRedirect, resolveLoggedOutHomeTarget } from "./homeRedirect";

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

describe("resolveLoggedOutHomeTarget", () => {
  it("sends cookie-less visitors to the configured services front page", () => {
    expect(resolveLoggedOutHomeTarget(false, "mariusz")).toBe("/mariusz");
  });

  it("defers to the page when no home username is configured", () => {
    expect(resolveLoggedOutHomeTarget(false, undefined)).toBeNull();
    expect(resolveLoggedOutHomeTarget(false, "")).toBeNull();
    expect(resolveLoggedOutHomeTarget(false, "   ")).toBeNull();
  });

  it("never redirects visitors that carry a session cookie", () => {
    expect(resolveLoggedOutHomeTarget(true, "mariusz")).toBeNull();
  });

  it("rejects hostname-looking values instead of open-redirecting", () => {
    expect(resolveLoggedOutHomeTarget(false, "evil.com")).toBeNull();
    expect(resolveLoggedOutHomeTarget(false, "..")).toBeNull();
  });
});

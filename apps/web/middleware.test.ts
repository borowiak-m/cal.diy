import { describe, expect, it } from "vitest";
import { resolveLoggedOutHomeTarget } from "./middleware";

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

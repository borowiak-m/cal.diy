import { describe, expect, it } from "vitest";
import { parseHomeUsernameFromEnviron } from "./runtimeEnv";

const environ = (vars: string[]) => vars.join("\0") + "\0";

describe("parseHomeUsernameFromEnviron", () => {
  it("extracts HOME_USERNAME from a /proc environ blob", () => {
    expect(parseHomeUsernameFromEnviron(environ(["PATH=/bin", "HOME_USERNAME=mariusz", "LANG=C"]))).toBe(
      "mariusz"
    );
  });

  it("returns undefined when the variable is absent", () => {
    expect(parseHomeUsernameFromEnviron(environ(["PATH=/bin", "HOME_USERNAMEX=other"]))).toBeUndefined();
    expect(parseHomeUsernameFromEnviron("")).toBeUndefined();
  });

  it("treats an empty value as unset", () => {
    expect(parseHomeUsernameFromEnviron(environ(["HOME_USERNAME="]))).toBeUndefined();
    expect(parseHomeUsernameFromEnviron(environ(["HOME_USERNAME=  "]))).toBeUndefined();
  });

  it("matches the open-redirect guard downstream by returning raw values", () => {
    expect(parseHomeUsernameFromEnviron(environ(["HOME_USERNAME= user_1 "]))).toBe("user_1");
    expect(parseHomeUsernameFromEnviron(environ(["HOME_USERNAME=evil.com"]))).toBe("evil.com");
  });
});

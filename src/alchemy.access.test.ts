import { describe, expect, it } from "vitest";

import { accessIdentitySelection } from "../alchemy.access";

describe("accessIdentitySelection", () => {
  it("leaves Cloudflare's account defaults intact when no provider is managed", () => {
    expect(accessIdentitySelection()).toEqual({
      allowedIdps: undefined,
      autoRedirectToIdentity: undefined,
    });
  });

  it("restricts the application to the managed identity provider", () => {
    expect(accessIdentitySelection("otp-provider-id")).toEqual({
      allowedIdps: ["otp-provider-id"],
      autoRedirectToIdentity: true,
    });
  });
});

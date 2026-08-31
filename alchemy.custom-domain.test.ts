import { describe, expect, it } from "vitest";
import {
  parseCustomDomain,
  resolveAccessHostname,
  resolveSelfHostDomain,
} from "./alchemy.custom-domain";

describe("custom self-host domains", () => {
  it("normalizes a hostname for the selfhost stage", () => {
    expect(resolveSelfHostDomain("selfhost", " SEO.CleanlyHQ.com. ")).toBe(
      "seo.cleanlyhq.com",
    );
  });

  it("does not attach a self-host domain to previews or hosted production", () => {
    expect(resolveSelfHostDomain("preview-42", "seo.cleanlyhq.com")).toBe(
      undefined,
    );
    expect(resolveSelfHostDomain("hosted-prod", "seo.cleanlyhq.com")).toBe(
      undefined,
    );
  });

  it.each([
    "https://seo.cleanlyhq.com",
    "seo.cleanlyhq.com/path",
    "localhost",
    "-seo.cleanlyhq.com",
  ])("rejects invalid CUSTOM_DOMAIN value %s", (value) => {
    expect(() => parseCustomDomain(value)).toThrow(/hostname without a scheme/);
  });

  it("uses the custom hostname for the Access application", () => {
    expect(
      resolveAccessHostname({
        customDomain: "seo.cleanlyhq.com",
        stageWorkerName: "open-seo-selfhost",
        workersSubdomain: "cleanly.workers.dev",
      }),
    ).toBe("seo.cleanlyhq.com");
  });

  it("falls back to workers.dev when no custom hostname is configured", () => {
    expect(
      resolveAccessHostname({
        stageWorkerName: "open-seo-selfhost",
        workersSubdomain: "cleanly.workers.dev",
      }),
    ).toBe("open-seo-selfhost.cleanly.workers.dev");
  });
});

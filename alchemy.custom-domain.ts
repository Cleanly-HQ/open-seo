const HOSTNAME_LABEL = /^(?!-)[a-z0-9-]{1,63}(?<!-)$/;

export function parseCustomDomain(raw: string): string {
  const domain = raw.trim().toLowerCase().replace(/\.$/, "");
  if (!domain) return "";

  if (
    domain.includes("://") ||
    domain.includes("/") ||
    domain.length > 253 ||
    !domain.includes(".") ||
    !domain.split(".").every((label) => HOSTNAME_LABEL.test(label))
  ) {
    throw new Error(
      `CUSTOM_DOMAIN must be a hostname without a scheme or path (for example, seo.example.com); received "${raw}".`,
    );
  }

  return domain;
}

export function resolveSelfHostDomain(
  stage: string,
  rawCustomDomain: string,
): string | undefined {
  if (stage !== "selfhost") return undefined;
  return parseCustomDomain(rawCustomDomain) || undefined;
}

export function resolveAccessHostname(options: {
  customDomain?: string;
  stageWorkerName: string;
  workersSubdomain: string;
}): string {
  return (
    options.customDomain ||
    `${options.stageWorkerName}.${options.workersSubdomain}`
  );
}

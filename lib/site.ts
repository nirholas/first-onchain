export const DEFAULT_SITE_URL = "https://first-onchain.ninabrekkerese.workers.dev";

export const SITE_NAME = "First";

export const SITE_DESCRIPTION =
  "First is an open-source Solana studio for inscribing text, JSON, SVG and small images with the first/1 memo protocol, publishing agent manifests, generating vanity keypairs in the browser, and launching Token-2022 coins. Non-custodial, devnet by default.";

export const SITE_PATHS = ["/", "/studio", "/explore", "/docs"] as const;

export function siteUrl(environment: NodeJS.ProcessEnv = process.env): string {
  const configured = environment.NEXT_PUBLIC_APP_URL?.trim();
  if (!configured) return DEFAULT_SITE_URL;
  try {
    const parsed = new URL(configured);
    return parsed.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

import { describe, expect, it } from "vitest";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { DEFAULT_SITE_URL, siteUrl } from "../lib/site";

describe("site configuration", () => {
  it("falls back to the default origin when none is configured", () => expect(siteUrl({ NODE_ENV: "test" })).toBe(DEFAULT_SITE_URL));
  it("uses the configured origin and drops any path or trailing slash", () => {
    expect(siteUrl({ NODE_ENV: "test", NEXT_PUBLIC_APP_URL: "https://first.example/" })).toBe("https://first.example");
    expect(siteUrl({ NODE_ENV: "test", NEXT_PUBLIC_APP_URL: "https://first.example/studio" })).toBe("https://first.example");
  });
  it("ignores a value that is not a URL", () => expect(siteUrl({ NODE_ENV: "test", NEXT_PUBLIC_APP_URL: "not a url" })).toBe(DEFAULT_SITE_URL));
  it("lists every public page in the sitemap with absolute URLs", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toEqual([DEFAULT_SITE_URL, `${DEFAULT_SITE_URL}/studio`, `${DEFAULT_SITE_URL}/explore`, `${DEFAULT_SITE_URL}/docs`]);
  });
  it("lets crawlers in, keeps them out of the API and points at the sitemap", () => {
    const result = robots();
    expect(result.sitemap).toBe(`${DEFAULT_SITE_URL}/sitemap.xml`);
    expect(JSON.stringify(result.rules)).toContain("/api/");
  });
});

import { describe, expect, it } from "vitest";
import { buildNewsSitemapXsl, buildSitemapXsl } from "./xsl";

// Crawlers read the stylesheet as HTML: a literal href="{s:loc}" became a
// 404 URL (/sitemaps/{s:loc}) in Google Search Console.
describe("sitemap stylesheets", () => {
  it.each([
    ["sitemap", buildSitemapXsl("fr")],
    ["news", buildNewsSitemapXsl("en")],
  ])("%s stylesheet has no attribute value template in href", (_name, xsl) => {
    expect(xsl).not.toMatch(/href="\{/);
    expect(xsl).toContain('<xsl:attribute name="href"><xsl:value-of select="s:loc"/></xsl:attribute>');
  });
});

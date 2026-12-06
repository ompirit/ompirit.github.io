# SEO checklist

## Implemented

- [x] Unique titles and descriptions for the homepage, services, case studies, pricing, founder, blog, and contact.
- [x] Canonical links on the existing production domain, Open Graph metadata, and a 1200 × 630 branded social cover.
- [x] Homepage WebSite JSON-LD for the OmPirit site name, Organization and founder Person JSON-LD, and Service JSON-LD on the six service pages.
- [x] Generated XML sitemap and robots.txt. Redirect and error pages carry noindex and are omitted from the sitemap.
- [x] Descriptive URLs, semantic headings, contextual internal links, and image alt text.
- [x] Legacy Posts and starter-post URLs redirect to the blog. Historical homepage anchors still resolve.
- [x] Configurable Google Search Console verification meta tag.
- [x] Hashed local bundles, system fonts, responsive layouts, and lazy loading below the fold.
- [x] Rails upgrade and AWS cost review guides linked from the services they support.

## After approval and publication

- [ ] Point the bare `ompirit.com` domain to GitHub Pages and confirm it redirects to `https://www.ompirit.com/`. The December 6, 2026 audit found the `www` CNAME pointing to `ompirit.github.io` and the bare-domain A records pointing elsewhere. [GitHub Pages DNS and redirects](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain-and-the-www-subdomain-variant)
- [ ] Verify the Search Console property with the approved token or DNS record. Set `google_site_verification` in site metadata if using the meta tag method.
- [ ] Submit `https://www.ompirit.com/sitemap.xml` and inspect the homepage, all service URLs, and the contact page after publication.
- [ ] Verify public social link previews, structured data, and performance on the production domain.
- [ ] Monitor real-world Core Web Vitals once production traffic supplies enough data.

## Search topics to measure

Use the Search Console Performance report to compare queries, indexed landing pages, clicks, and impressions for the markets you serve. Review both branded queries for OmPirit and service queries. The example searches below describe buyer intent. [Search Console performance guidance](https://developers.google.com/search/docs/monitor-debug/search-console-start/)

| Example query | Landing page |
| --- | --- |
| Ruby on Rails consulting for SaaS teams | `/services/ruby-on-rails/` |
| Legacy Ruby on Rails upgrade consultant | `/services/legacy-modernization/` |
| AWS cost optimization audit for SaaS | `/services/aws-devops/` |
| AI integration for an existing Rails app | `/services/ai-automation/` |
| Ruby on Rails maintenance and production support | `/services/maintenance-support/` |
| Custom SaaS MVP development partner | `/services/custom-software/` |

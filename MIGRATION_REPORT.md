# OmPirit migration report

## Implementation

The site now positions OmPirit as a founder-led Ruby on Rails, AWS and DevOps, and AI engineering partner for startups, SaaS companies, agencies, and international businesses. The detailed migration brief’s “We Build, Rescue and Scale Your Software” leads the homepage, with the Rails, cloud, and AI positioning immediately above it.

| Area | Changes |
| --- | --- |
| Homepage | Services-focused hero, customer problems, six service cards, introductory pricing, three featured case studies, founder introduction, and consultation links. |
| Services | Added a directory and landing pages for Rails development, legacy modernization, AWS and DevOps, AI integration, maintenance, and custom software. |
| Pricing | Added seven configurable packages with scope, deliverables, exclusions, and enquiry links, plus five engagement models. |
| Case studies | Added a directory and three write-ups on healthcare video streaming infrastructure, application architecture and testing, and Orderero mobile design. The first two describe prior professional work. Orderero comes from the existing OmPirit portfolio. |
| About | Replaced the starter copy with the company overview, mission and vision, founder biography, employment history, expertise, and public profiles. |
| Contact | Added a dedicated enquiry form with service preselection, feedback, email and phone, founder and company LinkedIn, and a browser-based consultation request page with email confirmation. |
| Blog | Added the Bridgetown collection index and editorial topics. The former Posts page and sample post redirect to the blog. |
| SEO and accessibility | Added page-specific metadata, canonicals, Open Graph, social cover, sitemap, robots.txt, JSON-LD, skip navigation, focus states, and reduced-motion styles. |
| Build and analytics | Kept Bridgetown, esbuild, Roda development support, and GitHub Pages. Added build-output checks, a pricing approval gate for the Pages deployment job, and first-party browser events for a future approved analytics adapter. |

## Preserved material and components

- Used the existing OmPirit wordmark and blue-on-navy palette, the original founder portrait, and existing portfolio and campaign artwork. Reused the Orderero screen images and cropped the existing campaign artwork for the hero and social card.
- Preserved the founder’s existing work history, technical expertise, LinkedIn link, business email, phone, and previously configured Formspree endpoint. Confirmed the founder’s GitHub handle from repository commit metadata and used the public company LinkedIn page.
- Reworked the existing shared layouts, navbar, footer, services, work history, founder, and contact components. Replaced hard-coded hashed filenames and CDN dependencies with the existing esbuild asset manifest and local styles and scripts.
- Retained `/about/`, the two error pages, existing image files, the old Posts and sample-post URLs, and historical homepage fragments.

## Verification

- Production build passed with Ruby 3.1.2, Node 20.3.1, Yarn Classic, and Bridgetown 1.3. The build emitted roughly 19.44 KB of minified CSS and 3.67 KB of minified JavaScript. Browserslist reported an outdated data snapshot in the existing lockfile.
- All three generated-site tests passed. They check sitemap membership and uniqueness, SEO and JSON-LD, asset paths, shared navigation, homepage cards, pricing, enquiry options, and redirects.
- Headless Chrome checked all 18 rendered page layouts at 1440, 768, 390, and 320 pixels. A separate check covered the two legacy redirects. Images decoded, internal links and fragments resolved, and no unexpected console errors or horizontal overflow were observed.
- Browser interactions covered the services menu, keyboard Escape behavior, the enquiry link’s service preselection, mobile navigation, a delayed bundle load, and the native form and navigation with JavaScript disabled.
- Simulated Formspree responses covered browser validation, a server field error, an interrupted request, rate limiting, and successful submission. The simulation also checked the contact conversion event. A follow-up Chrome check verified that both consultation buttons open the request form, desktop and mobile layouts render, and the confirmation and rejection states work with simulated responses.
- Axe detected zero violations at desktop and mobile widths for the selected WCAG A and AA rules. Automated checks cover part of accessibility conformance.
- Lighthouse 12.8.2 on the final local homepage scored 100 for performance, accessibility, best practices, and SEO in three mobile runs and one desktop run. Largest Contentful Paint measured 1.5 s on mobile and 0.4 s on desktop. Cumulative Layout Shift and Total Blocking Time were zero in all four runs after the mobile navigation was set to its collapsed state before first paint.
- The founder and company GitHub links returned HTTP 200. LinkedIn blocked automated requests, while the company page and the founder’s public posts were visible in search. Formspree responded to the read-only endpoint check. Delivery verification requires an authorized test submission.

## Pending publication checks

- Approve the proposed service prices and publishable project details. The healthcare case uses an anonymized title and keeps specific streaming components and performance results out of the public write-up until documented and cleared for release.
- Confirm Formspree Workflow field validation, spam and CAPTCHA settings, and delivery to the business inbox. The repository carries the form and error handling, plus the [provider-side validation checklist](DEPLOYMENT_CHECKLIST.md).
- Configure a calendar provider, WhatsApp link, Search Console token, and analytics integration if approved. Consultation requests use the existing Formspree endpoint and OmPirit confirms the call by email.
- Education and additional achievements did not have a source in the existing site content. Add them if supporting details are supplied.
- Confirm live HTTPS and DNS, hosted cache behavior, and field performance after a release is authorized.

Build and release steps are in the [README](README.md) and [deployment checklist](DEPLOYMENT_CHECKLIST.md). The implementation and preview build are local.

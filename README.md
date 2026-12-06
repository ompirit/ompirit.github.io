# OmPirit

OmPirit’s founder-led Ruby on Rails, AWS and DevOps, and AI engineering services site. The repository uses Bridgetown 1.3 with Liquid and Markdown, esbuild, and GitHub Pages.

## Local development

Use the Ruby version in `.ruby-version`, Node 24, and Yarn Classic. GitHub Actions selects the latest available Ruby 3.1 patch for its runner.

```sh
bundle install
yarn install --frozen-lockfile
bin/bridgetown start
```

Open [localhost:4000](http://localhost:4000/).

## Production build and checks

```sh
BRIDGETOWN_ENV=production bin/bridgetown deploy
yarn test
```

Bridgetown’s `deploy` command in this repository builds the static files in `output/`. GitHub Actions separately publishes the build when authorized. See the [deployment checklist](DEPLOYMENT_CHECKLIST.md).

## Edit content and settings

| Content | Location |
| --- | --- |
| Home, About, Blog, Contact | `src/index.md`, `src/about.md`, `src/blog.md`, `src/contact.md` |
| Service cards and service pages | `src/_data/services.yml`, `src/services/` |
| Case study cards and full write-ups | `src/_data/case_studies.yml`, `src/case-studies/` |
| Prices, scope, and engagement models | `src/_data/pricing.yml` |
| Business contact details, booking, social links, and Search Console token | `src/_data/site_metadata.yml` |
| Navigation and shared presentation | `src/_data/navigation.yml`, `src/_components/`, `src/_layouts/` |
| Canonical production domain | `bridgetown.config.yml` |

Consultation buttons open `/consultation/`, where visitors submit availability and a time zone. Formspree processes the request using the existing endpoint, and OmPirit confirms the time by email. Set `consultation_url` to an approved booking URL if one becomes available. The deployment checklist includes the settings and acceptance tests for server-side validation, spam protection, and email delivery.

## Blog

Add completed Markdown articles to `src/_posts/` using `YYYY-MM-DD-slug.md`. Give each article a unique `title` and `description`, set `layout: post`, and choose categories from `src/_data/blog.yml`. The blog index and sitemap use the Bridgetown collection. Planned topics include AWS cost reviews, Rails upgrades and performance, AI integration in Rails, startup testing, reliable CI/CD, fractional senior engineering, and agent-assisted business workflows.

## Analytics integration

The frontend emits `ompirit:analytics` browser events for `consultation_click`, `contact_form_submission`, `service_enquiry`, `pricing_visit`, `whatsapp_click` when configured, `case_study_visit`, and `acquisition_source`. Event details include the page path and, for acquisition, a bounded `utm_source` and the external referrer hostname when available. Contact conversion fires after Formspree confirms an AJAX submission. Use the Formspree submission record when hosted CAPTCHA is configured for native form submission.

An approved adapter can subscribe before the site bundle runs. Configure applicable consent before an approved adapter transmits events.

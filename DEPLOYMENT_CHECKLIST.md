# Deployment checklist

## Confirm business settings

- [ ] Approve the proposed USD prices and scope in `src/_data/pricing.yml`. Agree on support hours, time zone, response targets, and included capacity in each customer proposal.
- [ ] Review the case studies for publication. Keep healthcare infrastructure details and customer-attributed outcomes out of public copy until their release is authorized.
- [ ] Confirm that `ompirit.sw@gmail.com` receives enquiries and consultation requests. The consultation form collects availability and a time zone and OmPirit confirms the call by email. Set a booking URL only when an approved scheduling page exists.
- [ ] Keep the existing phone number. Set `whatsapp_url` only if the business confirms the WhatsApp destination.

## Formspree

GitHub Pages serves static files. The existing Formspree endpoint handles the POST. In the endpoint’s Workflow settings, add or verify these rules. [Formspree Workflow documentation](https://help.formspree.io/articles/building-your-form/getting-started-with-workflow/)

| Field | Type | Required | Maximum length |
| --- | --- | --- | --- |
| `name` | Text | Yes | 120 |
| `email` | Email | Yes | 254 |
| `company` | Text | No | 160 |
| `service` | Text | Yes | 64 |
| `budget` | Text | No | 64 |
| `message` | Text | Yes | 5000 |
| `timezone` | Text | No | 80 |
| `availability` | Text | No | 300 |

The forms share one endpoint, so the scheduling fields are optional in the shared Workflow. The consultation form requires both in the browser.

- [ ] Verify `ompirit.sw@gmail.com` under **Account → Linked Emails** in Formspree. For the form with ID `xbdplkyo`, select the verified address under **Workflow → Email → Settings**. Confirm that replies go to the visitor’s business email and that the form has appropriate retention and access settings. [Formspree recipient settings](https://help.formspree.io/articles/form-and-project-settings/changing-a-form-email-address/)
- [ ] Verify the built-in `_gotcha` server filter. If the dashboard presents a hosted CAPTCHA challenge, set `formspree_native_submission: true` in the site metadata so visitors can complete it. [Formspree honeypot documentation](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering/), [Formspree CAPTCHA settings](https://help.formspree.io/articles/form-and-project-settings/recaptcha-settings/)
- [ ] Send a labeled test enquiry and consultation request from an approved preview or staging origin after permission is granted. Check that the provider confirms receipt and the message reaches the business inbox.
- [ ] Check the server-side invalid-field response and suppression of a filled honeypot using a staging endpoint. Review any approved domain restrictions before applying them to production.

## Release

- [ ] Run `BRIDGETOWN_ENV=production bin/bridgetown deploy` and `yarn test` locally with the pinned Ruby and Node 20.
- [ ] Review the preview and complete the [SEO checklist](SEO_CHECKLIST.md).
- [ ] Confirm GitHub Pages uses GitHub Actions and serves `www.ompirit.com` via HTTPS.
- [ ] After explicit deployment and pricing approval, set the GitHub Actions repository variable `OMPIRIT_PRICING_APPROVED` to `true`. The workflow builds and tests main. Its Pages deployment job checks this variable.
- [ ] Merge and verify the published build, primary routes, old URLs, consultation links, and both form confirmations in a real browser.
- [ ] Review published cache behavior and production performance. To roll back, restore the last approved version through the existing GitHub Pages workflow.

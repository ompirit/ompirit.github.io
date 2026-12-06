export function track(name, fields = {}) {
  // An approved adapter can subscribe to this event after collecting any required consent.
  window.dispatchEvent(new CustomEvent("ompirit:analytics", {
    detail: { name, path: window.location.pathname, ...fields }
  }));
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-track]");
  if (link) track(link.dataset.track);
});

const pageEvents = { pricing: "pricing_visit", "case-study": "case_study_visit" };
const pageEvent = pageEvents[document.body.dataset.pageKind];
if (pageEvent) track(pageEvent);

const source = new URLSearchParams(window.location.search).get("utm_source");
const referrer = document.referrer ? new URL(document.referrer) : null;
const referrerHost = referrer && referrer.origin !== location.origin ? referrer.hostname : undefined;
const campaignSource = source && /^[a-z0-9_-]{1,40}$/i.test(source) ? source : undefined;

if (campaignSource || referrerHost) {
  track("acquisition_source", { source: campaignSource, referrerHost });
}

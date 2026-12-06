---
layout: page
title: Book a Free 30-Minute Consultation
seo_title: Book a Free Rails, AWS or AI Consultation
description: Request a free 30-minute conversation with OmPirit founder Sarbada Nanda Jaiswal about a Rails, AWS, DevOps, or AI project.
intro: Share a couple of times that work for you. Sarbada will follow up by email to confirm the call.
hide_cta: true
---
<div class="contact-grid">
  <section aria-labelledby="consultation-form-heading">
    <h2 id="consultation-form-heading">Request a time</h2>
    {% render "contact_form", metadata: site.metadata, consultation: true %}
  </section>
  <aside class="card contact-panel" aria-labelledby="consultation-details-heading">
    <h2 id="consultation-details-heading">What we’ll cover</h2>
    <p>Talk directly with {{ site.metadata.founder }} about your project, what’s blocking progress, and what OmPirit can help with.</p>
    <div class="contact-details">
      {% assign email_subject = 'Free 30-minute consultation request' | url_encode | replace: '+', '%20' %}
      <a href="mailto:{{ site.metadata.email | escape }}?subject={{ email_subject }}">Email your consultation request <span aria-hidden="true">↗</span></a>
      <a href="{{ '/contact/' | relative_url }}">Other ways to contact OmPirit <span aria-hidden="true">↗</span></a>
    </div>
  </aside>
</div>

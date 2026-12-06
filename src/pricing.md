---
layout: page
kind: pricing
title: Pricing & Engagements
seo_title: Rails, AWS DevOps & AI Consulting Prices
description: Compare proposed USD starting prices and deliverables for Rails audits, AWS cost reviews, AI pilots, maintenance, and engineering partnerships.
intro: Start with a defined audit, fix, or pilot. Reserve monthly engineering time when you need ongoing support.
---
{% render "pricing_cards", pricing: site.data.pricing %}

<section class="engagements" aria-labelledby="engagement-heading">
  <h2 id="engagement-heading">Flexible ways to work together</h2>
  <dl class="engagement-list">
    {% for model in site.data.pricing.engagements %}
      <div><dt>{{ model.name }}</dt><dd>{{ model.description }}</dd></div>
    {% endfor %}
  </dl>
</section>

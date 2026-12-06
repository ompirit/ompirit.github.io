---
layout: page
title: About OmPirit
seo_title: About the Founder | Rails, AWS DevOps & AI Engineering
description: Meet Sarbada Nanda Jaiswal, founder of OmPirit and a software engineer with 11+ years of Ruby on Rails, backend, AWS, and DevOps experience.
intro: OmPirit Software Pvt. Ltd. is a founder-led engineering company based in Nepal. We work remotely with startups, SaaS teams, agencies, and international businesses.
---
<div class="about-founder founder-grid">
  <img class="founder-photo" src="{{ site.metadata.founder_image | relative_url }}" width="{{ site.metadata.founder_image_width }}" height="{{ site.metadata.founder_image_height }}" alt="Portrait of {{ site.metadata.founder | escape }}" decoding="async">
  <div>
    <h2>{{ site.metadata.founder }}</h2>
    <p class="role">{{ site.metadata.founder_title }}</p>
    <p>I’m based in Birgunj, Nepal, and bring 11+ years of professional experience in Ruby on Rails, backend engineering, AWS, and DevOps. I help teams ship features, improve existing architecture, and resolve production problems. You work with me from the first discussion through delivery.</p>
    {% render "founder_links", metadata: site.metadata %}
  </div>
</div>

<div class="card-grid mission-grid">
  <section class="card">
    <h2>Mission</h2>
    <p>Help businesses build, modernize, and maintain reliable software through practical engineering, automation, and AI.</p>
  </section>
  <section class="card">
    <h2>Vision</h2>
    <p>Become a trusted engineering partner for businesses worldwide.</p>
  </section>
</div>

<section class="about-details" aria-labelledby="history-heading">
  <h2 id="history-heading">Professional experience</h2>
  <dl class="engagement-list">
    <div><dt>Sea Foam Media · Senior Software Engineer</dt><dd>Delivered product work, improved architecture, expanded test coverage, and supported deployments and cloud infrastructure.</dd></div>
    <div><dt>nSight Surgical · Senior Back End and DevOps Engineer</dt><dd>Owned backend systems, DevOps workflows, and production troubleshooting for a live product.</dd></div>
    <div><dt>Jyaasa and Whitehat · Engineer to Team Lead</dt><dd>Handled requirement breakdown, estimation, client communication, test-driven development, mentoring, and delivery across client projects.</dd></div>
  </dl>
</section>

<section class="about-details" aria-labelledby="expertise-heading">
  <h2 id="expertise-heading">Technical expertise</h2>
  <p>Ruby on Rails and API design, PostgreSQL, React and Vue integration, RSpec and Capybara, AWS, DigitalOcean, Heroku, Terraform, and continuous delivery. Sarbada’s work also includes technical estimation, architecture planning, and mentoring across distributed teams.</p>
  <a class="text-link" href="{{ '/case-studies/' | relative_url }}">Explore case studies <span aria-hidden="true">↗</span></a>
</section>

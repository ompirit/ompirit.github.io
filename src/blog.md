---
layout: page
title: Engineering Blog
seo_title: Ruby on Rails, AWS DevOps & AI Engineering Blog
description: Read engineering notes from OmPirit on Rails, AWS, DevOps, modernization, AI integration, and business automation.
intro: Practical engineering notes on keeping software reliable, maintainable, and easier to ship.
---
{% assign posts = collections.posts.resources | where_exp: "post", "post.data.noindex != true" %}
{% if posts.size > 0 %}
<section aria-labelledby="articles-heading">
  <h2 id="articles-heading" class="section-title">Articles</h2>
  <div class="card-grid">
    {% for post in posts %}
      <article class="card">
        <p class="post-meta"><time datetime="{{ post.data.date | date: '%Y-%m-%d' }}">{{ post.data.date | date: "%B %e, %Y" }}</time></p>
        <h3><a href="{{ post.relative_url }}">{{ post.data.title }}</a></h3>
        <p>{{ post.data.description }}</p>
      </article>
    {% endfor %}
  </div>
</section>
{% else %}
<p>Articles are in preparation. For examples of past engineering work, browse the <a href="{{ '/case-studies/' | relative_url }}">case studies</a>.</p>
{% endif %}
<h2 class="section-title blog-topics">Editorial topics</h2>
<ul class="topic-list">
  {% for category in site.data.blog.categories %}<li>{{ category }}</li>{% endfor %}
</ul>

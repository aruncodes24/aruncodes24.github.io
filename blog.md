---
title: "Blog"
layout: archive
permalink: /blog/
author_profile: true
classes: wide
---

Explore articles, tutorials, and notes on software engineering, backend development, programming, and system design.

<div class="blog-grid">
{% for post in site.posts %}
  <article class="blog-card">

    <a href="{{ post.url | relative_url }}" class="blog-card__image-link">
      {% if post.header.teaser %}
        <img
          src="{{ post.header.teaser | relative_url }}"
          alt="{{ post.title }}"
          class="blog-card__image"
          loading="lazy">
      {% else %}
        <div class="blog-card__placeholder">
          <span>ARUN CODES</span>
        </div>
      {% endif %}
    </a>

    <div class="blog-card__content">
      <p class="blog-card__date">
        {{ post.date | date: "%B %d, %Y" }}
      </p>

      <h2 class="blog-card__title">
        <a href="{{ post.url | relative_url }}">
          {{ post.title }}
        </a>
      </h2>

      <p class="blog-card__excerpt">
        {{ post.excerpt | strip_html | truncate: 150 }}
      </p>

      <a href="{{ post.url | relative_url }}" class="blog-card__read-more">
        Read article →
      </a>
    </div>

  </article>
{% endfor %}
</div>

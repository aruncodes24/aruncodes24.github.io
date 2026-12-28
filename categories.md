---
title: "Categories"
layout: single
permalink: /categories/
author_profile: true
---

Explore articles by category.

{% assign categories = site.categories | sort %}
{% for category in categories %}
## {{ category[0] | capitalize }}

{% for post in category[1] %}
- [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}

{% endfor %}

---
layout: entry
title: "Archives"
permalink: /blog/archives/
redirect_from:
  - /year-archive/
  - /wordpress/blog-posts/
toc: false
---
<ul class="cloud">
 <li><a href="{{ '/blog/categories/' | relative_url }}">Categories</a></li>
 <li><a href="{{ '/blog/tags/' | relative_url }}">Tags</a></li>
</ul>

{%- assign lang = 'en' -%}
{%- assign posts = site.posts | where: 'lang', 'en' -%}
{%- assign years = posts | group_by_exp: 'p', "p.date | date: '%Y'" -%}
{%- for year in years %}
<h2 id="y{{ year.name }}">{{ year.name }}</h2>
<ul class="index">
{%- for post in year.items %}
 <li><a href="{{ post.url | relative_url }}">{{ post.title }}</a><time class="dt" datetime="{{ post.date | date: '%Y-%m-%d' }}">{% include date.html d=post.date f='dmy_abbr' %}</time></li>
{%- endfor %}
</ul>
{%- endfor %}

---
layout: entry
title: "Categories"
permalink: /blog/categories/
redirect_from:
  - /categories/
toc: false
---
<ul class="cloud">
 <li><a href="{{ '/blog/archives/' | relative_url }}">Archives</a></li>
 <li><a href="{{ '/blog/tags/' | relative_url }}">Tags</a></li>
</ul>

{%- assign lang = 'en' -%}
{%- assign t = site.data.t.en -%}
{%- assign posts = site.posts | where: 'lang', 'en' -%}
{%- assign names = posts | map: 'categories' | join: ',' | split: ',' | uniq | sort -%}
{%- for tag in names %}
<h2 id="{{ tag }}">{{ t.cats[tag] | default: tag }}</h2>
<ul class="index">
{%- for post in posts %}{% if post.categories contains tag %}
 <li><a href="{{ post.url | relative_url }}">{{ post.title }}</a><time class="dt" datetime="{{ post.date | date: '%Y-%m-%d' }}">{% include date.html d=post.date f='dmy_abbr' %}</time></li>
{%- endif %}{% endfor %}
</ul>
{%- endfor %}

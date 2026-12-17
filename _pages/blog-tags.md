---
layout: entry
title: "Tags"
permalink: /blog/tags/
redirect_from:
  - /tags/
toc: false
---
<ul class="cloud">
 <li><a href="{{ '/blog/archives/' | relative_url }}">Archives</a></li>
 <li><a href="{{ '/blog/categories/' | relative_url }}">Categories</a></li>
</ul>

{%- assign lang = 'en' -%}
{%- assign t = site.data.t.en -%}
{%- assign posts = site.posts | where: 'lang', 'en' -%}
{%- assign names = posts | map: 'tags' | join: ',' | split: ',' | uniq | sort -%}
{%- for tag in names %}
<h2 id="{{ tag }}">{% include tag.html %}</h2>
<ul class="index">
{%- for post in posts %}{% if post.tags contains tag %}
 <li><a href="{{ post.url | relative_url }}">{{ post.title }}</a><time class="dt" datetime="{{ post.date | date: '%Y-%m-%d' }}">{% include date.html d=post.date f='dmy_abbr' %}</time></li>
{%- endif %}{% endfor %}
</ul>
{%- endfor %}

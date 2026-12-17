---
layout: entry
title: "Sitemap"
permalink: /sitemap/
redirect_from:
  - /collection-archive/
  - /page-archive/
  - /markdown/
  - /non-menu-page/
  - /nmp
  - /nmp/
  - /md/
  - /markdown.html
  - /archive-layout-with-content/
toc: false
---
<h2 id="pages">Pages</h2>
<ul class="index">
{%- for p in site.pages %}
{%- if p.title and p.sitemap != false %}
 <li><a href="{{ p.url | relative_url }}"{% if p.lang == 'fr' %} lang="fr"{% endif %}>{{ p.title }}</a>{% if p.lang == 'fr' %}<span class="dt">Français</span>{% endif %}</li>
{%- endif %}
{%- endfor %}
</ul>

<h2 id="posts">Posts</h2>
<ul class="index">
{%- for p in site.posts %}
 <li><a href="{{ p.url | relative_url }}"{% if p.lang == 'fr' %} lang="fr"{% endif %}>{{ p.title }}</a>{% if p.lang == 'fr' %}<span class="dt">Français</span>{% endif %}</li>
{%- endfor %}
</ul>

{%- for c in site.collections %}
{%- unless c.output == false or c.label == 'posts' or c.docs.size == 0 %}
<h2 id="{{ c.label }}">{{ c.label | capitalize }}</h2>
<ul class="index">
{%- for p in c.docs %}
 <li><a href="{{ p.url | relative_url }}">{{ p.title }}</a></li>
{%- endfor %}
</ul>
{%- endunless %}
{%- endfor %}

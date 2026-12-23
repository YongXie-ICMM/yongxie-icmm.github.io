---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: true
---

[XML sitemap]({{ '/sitemap.xml' | relative_url }})

<h2>Pages</h2>
<ul>
{% for entry in site.pages %}
  {% if entry.title and entry.sitemap != false and entry.url != page.url and entry.url != '/404.html' %}
    <li><a href="{{ entry.url | relative_url }}">{{ entry.title | escape_once }}</a></li>
  {% endif %}
{% endfor %}
</ul>

{% for collection in site.collections %}
  {% if collection.output and collection.docs.size > 0 %}
    <h2>{{ collection.label | capitalize }}</h2>
    <ul>
    {% assign records = collection.docs | sort: 'date' | reverse %}
    {% for entry in records %}
      {% if entry.title and entry.sitemap != false %}
        <li><a href="{{ entry.url | relative_url }}">{{ entry.title | strip_html | escape_once }}</a></li>
      {% endif %}
    {% endfor %}
    </ul>
  {% endif %}
{% endfor %}

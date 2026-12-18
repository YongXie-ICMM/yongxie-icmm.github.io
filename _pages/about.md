---
permalink: /
title: "Home"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

Welcome! I am **Yong Xie**, a Visiting Professor at **ICMM-CSIC (Madrid, Spain)**. I served as an Associate Professor at **Xidian University (China)** from July 2020 through December 2026.

My research focuses on the **synthesis, characterization, and device applications of low-dimensional materials**, with emphasis on the optical, mechanical, and electronic properties of **2D semiconductors** and their use in **optoelectronic devices, sensing, and AI-enabled scientific instrumentation**.

With 17+ years of research experience across academia and industry, I work at the intersection of **materials science**, **device engineering**, and **AI for Science**.

## Research Interests

- Optical and electronic properties of low-dimensional semiconductors
- 2D materials for optoelectronics and sensing
- AI agents and autonomous workflows for scientific experiments

## Quick Links

- 📄 [Publications](/publications/)
- 🎤 [Talks](/talks/)
- 📰 [Group News](/group-news/)
- 👨‍🏫 [Teaching](/teaching/)
- 📘 [Learning Resources](/learning/)
- 🧾 [Curriculum Vitae](/cv/)

## Latest Highlights

- 📣 On Monday, 14 December 2026, I passed the oral defense for a **Tenured Scientist** position at **ICMM-CSIC**. I’ll officially join the institute soon. [CSIC *oposición* results (PDF)](https://sede.csic.gob.es/tramites/convocatorias-de-personal/convocatoria/url-externa?url=https://bambu.csic.es/alfresco/webdav/aplicaciones/Convocatorias/rrhh/2024/12/38140/75889/2024_12_38140_75889_CL24_5_PUB_APROB_SEGUNDA%20fase_Sintesis%20y%20Aplicacion%20de%20Materiales%20Bidimensionales.pdf)
- 🏆 **AgentX-AgentBeats 2026 (UC Berkeley):** our team *MateFin* won **1st place (tie)** in the Web Agent track. [Read more](/group-news/)
- 🧪 **Recent publications (2026)** include a [mini-review on autonomous 2D device development](/publication/2026-12-10-autonomous-development-of-2d-devices) in *Nano Letters*, a News & Views article on sliding ferroelectricity in *Nature Nanotechnology*, and studies of submicron patterning in *Nanoscale Advances* and LED-based reconstructive spectroscopy in *Applied Physics Letters*. [Publications](/publications/)
- 🎓 **Student & group updates:** invited talks, thesis defenses, and academic activities. [Group News](/group-news/)

## Selected Publications

{% assign selected_pubs = site.publications | where: 'selected', true | sort: 'date' | reverse %}
{% for post in selected_pubs %}
- **{{ post.title }}** ({{ post.date | date: "%Y" }})  
  {% if post.venue %}<em>{{ post.venue }}</em>{% endif %}{% if post.link %} · [Link]({{ post.link }}){% endif %}{% if post.paperurl %} · [PDF]({{ post.paperurl }}){% endif %}
{% endfor %}

➡️ [View full publications list](/publications/)

## Recent Talks

{% assign recent_talks = site.talks | sort: 'date' | reverse %}
{% for post in recent_talks limit:3 %}
- **{{ post.title }}** ({{ post.date | date: "%Y-%m" }}){% if post.venue %} — {{ post.venue }}{% endif %}{% if post.location %}, {{ post.location }}{% endif %}
{% endfor %}

➡️ [View all talks](/talks/)

## Contact

- Email: [xieyong.nwpu@gmail.com](mailto:xieyong.nwpu@gmail.com)
- Google Scholar: [Profile](https://scholar.google.com/citations?user=bX_QzCQAAAAJ&hl)
- LinkedIn: [Yong Xie](https://www.linkedin.com/in/yong-xie-2694a315)

---

## Visitor Statistics

<p style="font-size: 0.95em; color: #666;">
  <span>👀 Site page views: <span id="site-page-views">Loading…</span></span>
  &nbsp;|&nbsp;
  <span>🧑‍🤝‍🧑 Unique visitors: <span id="site-unique-visitors">Loading…</span></span>
</p>

<p style="font-size: 0.8em; color: #777;">Counting started 28 October 2026. Unique visitors are estimated per browser.</p>

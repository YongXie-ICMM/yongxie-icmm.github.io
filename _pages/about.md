---
permalink: /
title: "Home"
author_profile: true
lattice: true
redirect_from: 
  - /about/
  - /about.html
---

<div class="yx-overview">
  <div class="yx-intro">
    <p>I use <strong>AI</strong> to guide the synthesis of <strong>2D materials</strong>, explore their device applications and automate experiments. I study how strain changes the optical and electronic properties of 2D semiconductors and develop <strong>optoelectronic devices and sensors</strong>.</p>
    <p>With 20+ years of research and engineering experience across academia and industry, I work at the intersection of <strong>materials science</strong>, <strong>device engineering</strong>, and <strong>AI for Science</strong>.</p>
  </div>
  {% include research-gallery.html %}
</div>

## Research Interests

- [**AI for 2D materials** Can AI measure the twist angle between two MoS₂ layers from a microscope image?](/publication/2024-02-26-identification-twisted-bilayer)
- [**Strain engineering** How much can we tune a resonator’s frequency by stretching an atomically thin membrane?](/publication/2021-02-straining-tuning-nems-comb-drive)
- [**2D material photodetectors** Can we build a light detector on a sheet of paper?](/publication/2022-12-09-ws2-photodetectors-on-paper)

## For Students

<div class="yx-students">
  <div>
    <p>PhD students <strong>Qianqian Wu</strong> and <strong>Ying Zhang</strong> turned a €200 LCD 3D printer into a tool for <a href="/publication/2025-10-10-low-cost-maskless-photolithography-for-van-der-waals-materials-and-devices">patterning microelectronic devices</a>.</p>
    <p>Thinking about a <a href="/team/#prospective-students">thesis project or a research visit</a> at ICMM-CSIC in Madrid? <a href="mailto:xieyong.nwpu@gmail.com?subject=Student%20research%20inquiry">Email me</a> with a question you’d like to explore, a little about your background and when you could start.</p>
    <p class="yx-student-links"><a href="/team/#projects">Student projects</a> <a href="/team/">Meet the team</a> <a href="/photos/">Group photos</a> <a href="/learning/">Learning resources</a></p>
  </div>
  <img src="/images/2025-small-methods-figure2.jpg" width="1440" height="1080" alt="The team behind the LCD 3D printer photolithography study" loading="lazy">
</div>

## Latest Highlights

- *Nano Letters* featured our [mini-review on autonomous 2D device development](/publication/2026-12-10-autonomous-development-of-2d-devices) on a [supplementary cover of its 23 December issue](/group-news/#nano-letters-cover).

- **Asia Marchesin** has won an [Erasmus+ EU4EU scholarship](/group-news/#asia-marchesin) to join our group at ICMM-CSIC and work on photodetectors based on 2D materials.

- On Monday, 14 December 2026, I passed the oral defense for a **Tenured Scientist** position at **ICMM-CSIC**. I’ll officially join the institute soon. [CSIC *oposición* results (PDF)](https://sede.csic.gob.es/tramites/convocatorias-de-personal/convocatoria/url-externa?url=https://bambu.csic.es/alfresco/webdav/aplicaciones/Convocatorias/rrhh/2024/12/38140/75889/2024_12_38140_75889_CL24_5_PUB_APROB_SEGUNDA%20fase_Sintesis%20y%20Aplicacion%20de%20Materiales%20Bidimensionales.pdf)
- **AgentX-AgentBeats 2026 (UC Berkeley):** our team *MateFin* won **1st place (tie)** in the Web Agent track. [Read more](/group-news/)
- **Recent publications (2026)** include a News & Views article on sliding ferroelectricity in *Nature Nanotechnology* and studies of submicron patterning in *Nanoscale Advances* and LED-based reconstructive spectroscopy in *Applied Physics Letters*. [Publications](/publications/)

## Selected Publications

{% include author-key.html %}

{% assign selected_pubs = site.publications | where: 'selected', true | sort: 'date' | reverse %}
<ul class="yx-publications">
{% for post in selected_pubs %}
  {% assign first_author = post.citation | split: ". (" | first | split: ", " | first | strip %}
  {% if first_author == site.author.name or post.co_first_authors contains site.author.name or post.corresponding_authors contains site.author.name %}
    {% include record-row.html %}
  {% endif %}
{% endfor %}
</ul>

[View full publications list](/publications/)

## Recent Talks

{% assign recent_talks = site.talks | sort: 'date' | reverse %}
{% for post in recent_talks limit:3 %}
- [**{{ post.title }}**]({{ post.url }}) ({{ post.date | date: "%Y-%m" }}){% if post.venue %} — {{ post.venue }}{% endif %}{% if post.location %}, {{ post.location }}{% endif %}
{% endfor %}

[View all talks](/talks/)

## Quick Links

- [Publications](/publications/)
- [Talks](/talks/)
- [Group News](/group-news/)
- [Teaching](/teaching/)
- [Learning Resources](/learning/)
- [Curriculum Vitae](/cv/)

## Contact

- Email: [xieyong.nwpu@gmail.com](mailto:xieyong.nwpu@gmail.com)
- Google Scholar: [Profile](https://scholar.google.com/citations?user=bX_QzCQAAAAJ&hl)
- LinkedIn: [Yong Xie](https://www.linkedin.com/in/yong-xie-2694a315)

---

## Visitor Statistics

<p style="font-size: 0.95em; color: #666;">
  <span>Site page views: <span id="site-page-views">Loading…</span></span>
  &nbsp;|&nbsp;
  <span>Unique visitors: <span id="site-unique-visitors">Loading…</span></span>
</p>

<p style="font-size: 0.8em; color: #777;">Counting started 28 October 2026. Unique visitors are estimated per browser.</p>

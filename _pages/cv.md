---
layout: single
title: "CV"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

<nav class="section-jumps" aria-label="CV sections">
  <a href="#education">Education</a>
  <a href="#work-experience">Experience</a>
  <a href="#skills">Skills</a>
  <a href="#publications">Selected publications</a>
  <a href="#talks">Talks</a>
  <a href="#teaching">Teaching</a>
  <a href="#honors">Honors</a>
  <a class="outbound" href="/files/CV_XieYong202602.pdf">Two-page CV (PDF) ↓</a>
</nav>

**Incoming Tenured Scientist at ICMM-CSIC**

On 14 December 2026, I passed the oral defense in the CSIC *oposición* for a Tenured Scientist (*Científico Titular*) position. My formal appointment is pending. [Official CSIC results (PDF)](https://sede.csic.gob.es/tramites/convocatorias-de-personal/convocatoria/url-externa?url=https://bambu.csic.es/alfresco/webdav/aplicaciones/Convocatorias/rrhh/2024/12/38140/75889/2024_12_38140_75889_CL24_5_PUB_APROB_SEGUNDA%20fase_Sintesis%20y%20Aplicacion%20de%20Materiales%20Bidimensionales.pdf)

Education
------
* **PhD in Materials Science** · Northwestern Polytechnical University, Xi’an, China
  * Visiting PhD Student, Institute of Semiconductor Physics, Ulm University, Germany (October 2007 – March 2010). In Klaus Thonke’s group, I grew ZnO nanostructures by epitaxy, characterized their optical properties and studied their use in photodetectors.
* **BS in Materials Science** · Northwestern Polytechnical University, Xi’an, China

Work Experience
------
* **Visiting Professor** · August 2021 – Present
  * Materials Science Institute of Madrid (ICMM-CSIC), Madrid, Spain
  * At ICMM-CSIC, I use AI to guide the synthesis of 2D materials, explore their device applications and automate experiments. I also study how strain affects 2D semiconductors and develop optoelectronic devices and sensors.

* **Associate Professor** · July 2020 – December 2026
  * School of Advanced Materials and Nanotechnology, Xidian University, Xi’an, China
  * I taught and supervised students in materials science and studied 2D semiconductors for optoelectronics and sensing. My work also focused on machine learning for materials research and laboratory automation.

* **Postdoctoral Researcher** · November 2017 – November 2019
  * Department of Electrical Engineering and Computer Science, Case Western Reserve University, Cleveland, USA
  * In Philip Feng’s group, I studied how mechanical strain changes the optical and electronic properties of 2D semiconductors. I fabricated and characterized nanoscale devices for optoelectronics and sensing.

* **Assistant Professor** · July 2014 – June 2020
  * School of Advanced Materials and Nanotechnology, Xidian University, Xi’an, China
  * I taught materials science and studied wide-bandgap semiconductors, including III-nitrides and oxides, as well as 2D materials for sensors. During this appointment, I conducted postdoctoral research at Case Western Reserve University from November 2017 to November 2019.

* **MEMS Engineer / Project Manager** · April 2013 – June 2014
  * FACRI, Xi’an, China
  * I coordinated a joint project with Fraunhofer ENAS in Germany that brought MEMS gyroscopes into mass production.

Skills
------
* Materials preparation, device fabrication and characterization
  * Nanofabrication
  * Optical spectroscopy
  * Electrical measurements
* Machine learning for materials science
  * Deep learning with PyTorch
  * Computer vision
* MEMS/NEMS device design, fabrication and characterization
* Programming languages
  * Python
  * MATLAB

<h2 id="publications">Selected publications</h2>

[Browse all publications by research area and year →](/publications/)

{% include author-key.html %}

<ul class="yx-publications">
  {% for post in site.publications reversed %}
    {% unless post.show_in_cv == false %}{% include record-row.html %}{% endunless %}
  {% endfor %}
</ul>

Talks
------
<ul class="yx-publications">
  {% for post in site.talks reversed %}
    {% include record-row.html %}
  {% endfor %}
</ul>

Teaching
------
{% assign courses = site.teaching | sort: "course_order" %}
<ul>
  {% for course in courses %}
  <li><a href="{{ course.url }}">{{ course.title }}</a> · {{ course.schedule }}</li>
  {% endfor %}
</ul>

[Course descriptions and teaching certificates](/teaching/)

Honors
------
* **2026** — **1st Place (tie), Web Agent Track**, UC Berkeley AgentX-AgentBeats Phase 1 (team: *MateFin*; 1,300+ teams)
* **2020** — **IOP China Top Cited Paper Award (Nanoscience)**
  * Paper: *Controllable growth of monolayer MoS2 by chemical vapor deposition via close MoO2 precursor for electrical and optical applications*
* **2020** — **IOP China Top Cited Paper Award (Nanoscience)**
  * Paper: *NaCl-assisted one-step growth of MoS2-WS2 in-plane heterostructures*
* **2015** — **Shaanxi Provincial Excellent Doctoral Dissertation Award**
  * Dissertation: *ZnO low-dimensional materials: growth, property characterization, and applications*
* **2004** — **First Prize**, 5th Shaanxi Provincial Undergraduate Advanced Mathematics Competition

Learning Certificates
------
* **2026** — **Agentic AI MOOC**, Berkeley Center for Responsible, Decentralized Intelligence
  * Issued: Feb 2026
* **2025** — **6.00.2x: Introduction to Computational Thinking and Data Science**, MITx Courses
  * Issued: Dec 2025
  * Credential ID: `ad9a41d3054a49c993e4980c21198ef2`
* **2022** — **Fundamentals of Statistics** (edX Verified Certificate), MITx Courses
  * Issued: May 2022
  * Credential ID: `dd8c3aa0874b48e0ad3f43ef580f3c38`
* **2021** — **Data Analysis: Statistical Modeling and Computation in Applications**, MITx Courses
  * Issued: Jun 2021
  * Credential ID: `f523a4a64e6d4993bc73319d6985572b`
* **2021** — **Phot1x: Silicon Photonics Design, Fabrication and Data Analysis**, UBCx
  * Issued: Apr 2021
  * Credential ID: `554a987262e648baacc005d115a696cf`
* **2020** — **6.86x: Machine Learning with Python — From Linear Models to Deep Learning**, MITx Courses
  * Issued: Jun 2020
  * Credential ID: `cb0677194fb24426a7fdcd5f1d741e9a`
* **2019** — **Probability: The Science of Uncertainty and Data**, MITx Courses
  * Issued: Sep 2019
  * Credential ID: `6b49ec578d5d4ab19f1f05a12e2ae20a`
* **2019** — **3.46.2x: Photonic Integrated Circuits 1**, MITx Courses
  * Issued: Jun 2019
  * Credential ID: `bc369061c70b4690939e297b2831170f`
* **2017** — **Interfacing with the Arduino**, Coursera
  * Issued: Mar 2017
  * Credential ID: `4WLJSJWL3LVT`

Service and Leadership
------
* Organized workshops on low-dimensional materials
* Supervised graduate students in materials science
* Reviewer for journals: Nano Letters, Small, APL, JAP

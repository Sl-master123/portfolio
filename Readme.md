<div align="center">

# Vikum Kalhara — Personal Portfolio

**A responsive personal portfolio website for Vikum Kalhara Chandrathilaka**, a BICT (Hons) undergraduate and full-stack developer based in Sri Lanka.

[![Primary Site](https://img.shields.io/badge/Live%20Site-vikumkalhara.com.lk-00d4ff?style=for-the-badge&logo=google-chrome&logoColor=white)](https://vikumkalhara.com.lk/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![WebP](https://img.shields.io/badge/Assets-WebP%20Optimized-7C3AED?style=for-the-badge)](https://developers.google.com/speed/webp)

<br />

<img width="100%" alt="Vikum Kalhara Portfolio Hero Preview" src="https://github.com/user-attachments/assets/09fa3657-c1d8-4940-b30b-68f748752ee1" />

</div>

---

## Live Links

| Type | URL | Notes |
| :--- | :--- | :--- |
| **Primary Site** | [https://vikumkalhara.com.lk/](https://vikumkalhara.com.lk/) | Main production domain |
| **Secondary Domain** | `http(s)://vikumkalhara.free.nf/` | 301 redirected to primary domain |
| **Legacy Domain** | `vikumkalhara.shop` | 301 redirected to primary domain |

---

## Preview Gallery

<div align="center">
  <img width="49%" alt="Portfolio Preview 1" src="https://github.com/user-attachments/assets/a9e42d79-70e1-402f-aa36-781a48ca90c3" />
  <img width="49%" alt="Portfolio Preview 2" src="https://github.com/user-attachments/assets/9edab859-93a8-4870-9d5d-b11f58d68210" />
  <br />
  <img width="49%" alt="Portfolio Preview 3" src="https://github.com/user-attachments/assets/38472aa8-9006-42cd-a4a3-6511cfa642c8" />
  <img width="49%" alt="Portfolio Preview 4" src="https://github.com/user-attachments/assets/692e2b9a-68fb-4a03-a3cc-8eef0ff2cde9" />
  <br />
  <img width="100%" alt="Portfolio Preview 5" src="https://github.com/user-attachments/assets/0a883ca1-c67b-4585-890a-4516a27b05aa" />
</div>

---

## Highlights

- **Cosmic Visual Design:** Preserves the dark/cyan/violet aesthetic, frosted glass navbar, and interactive 3D hero image carousel across desktop and mobile layouts.
- **Self-Hosted WebP Media:** All images (local + previously external Google Drive assets) are compressed to high-resolution **WebP** and self-hosted in `pic/` and `pic/drive/` for fast, reliable loading with zero broken external links.
- **Performance Optimizations:** Fast non-blocking loader, lazy-loaded below-the-fold images, deferred scripts, and lazy-loaded Tawk.to live chat.
- **Stability & Bug Fixes:** Resolved JavaScript runtime errors (`cursorRing`/`cursorDot`, chat button crash, `.cosmic-text` parallax displacement, and overlapping floating buttons).
- **Dynamic JSON-Driven Content:** Easy content updates for education, portfolio, projects, events, and sports sections via local JSON files.
- **Dual-Domain SEO & Redirects:** 301 redirects (`vikumkalhara.free.nf`, `www.vikumkalhara.com.lk`, `vikumkalhara.shop` → `https://vikumkalhara.com.lk`), Open Graph, Twitter Card, Schema.org JSON-LD, `robots.txt`, and `sitemap.xml`.

---

## Technology Stack

- **Core:** HTML5, CSS3, Vanilla JavaScript, JSON
- **Libraries & Icons:** AOS (Animate On Scroll), Boxicons
- **Media & Hosting:** WebP, Apache (`.htaccess` 301 redirects)

---

## Project Structure

```text
htdocs/
├── index.html
├── .htaccess
├── css/
│   ├── style.css
│   └── mobile-force.css
├── js/
│   ├── json-loader.js
│   └── script.js
├── data/
│   ├── education.json
│   ├── events.json
│   ├── hero-images.json
│   ├── portfolio.json
│   ├── projects.json
│   └── sports.json
├── icons/
│   ├── apple-touch-icon.png
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   └── favicon.ico
├── pic/
│   ├── drive/                 # All 36 compressed high-res WebP images (formerly Google Drive)
│   ├── c1-1.webp ... c1-3.webp
│   ├── f1.webp ... f3.webp
│   ├── learning-club.webp
│   ├── og-image.png
│   ├── school-1.webp ... school-4.webp
│   ├── university.webp
│   ├── vikum.webp
│   ├── vkc.webp
│   └── yaathra-final.webp
├── robots.txt
├── sitemap.xml
├── BingSiteAuth.xml
└── google-verification-template.html

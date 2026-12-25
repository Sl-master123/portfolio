# Vikum Kalhara Portfolio

A responsive personal portfolio website for Vikum Kalhara Chandrathilaka, a BICT (Hons) undergraduate and full-stack developer based in Sri Lanka.

**Live site:** https://vikumkalhara.shop/

## Highlights

- Responsive desktop and mobile layouts
- 3D hero image carousel
- Dynamic education, portfolio, project, event, and sports sections
- SEO metadata, Open Graph metadata, structured data, robots.txt, and sitemap
- Local JSON-based content management
- Contact and social media links

## Technology

- HTML5
- CSS3
- JavaScript
- JSON
- AOS and Boxicons

## Project Structure

```text
htdocs/
├── index.html
├── css/
│   ├── style.css
│   └── mobile-force.css
├── js/
│   ├── script.js
│   └── json-loader.js
├── data/
│   ├── education.json
│   ├── events.json
│   ├── hero-images.json
│   ├── portfolio.json
│   ├── projects.json
│   └── sports.json
├── pic/
├── robots.txt
├── sitemap.xml
├── BingSiteAuth.xml
└── google-verification-template.html
```

## Run Locally

This is a static website. Use a local HTTP server so the JSON files load correctly.

### With Python

```powershell
cd "E:\Education\Important Projects\Projects\Portfolio\htdocs"
python -m http.server 8000
```

Open http://localhost:8000 in a browser.

### With Node.js

```powershell
npx http-server .
```

## Update Portfolio Content

Content loaded dynamically is stored in the `data/` directory:

- `hero-images.json` - Images displayed in the hero carousel
- `portfolio.json` - Freelance and work gallery content
- `projects.json` - Project cards
- `education.json` - Education timeline
- `events.json` - Events and activities
- `sports.json` - Sports achievements

After editing a JSON file, validate that it is valid JSON before opening or redeploying the site.

## Deployment

Upload the contents of this directory to the hosting provider's web root. Keep all relative folders and JSON paths unchanged.

Before deployment:

1. Update the canonical URL, social preview metadata, and JSON-LD in `index.html` if the domain changes.
2. Update `robots.txt` and `sitemap.xml` if the public URL changes.
3. Confirm all local and external images are accessible.
4. Test major sections at desktop and mobile viewport sizes.

# Vikum Kalhara Portfolio

<img width="1748" height="888" alt="image" src="https://github.com/user-attachments/assets/09fa3657-c1d8-4940-b30b-68f748752ee1" />


A responsive personal portfolio website for Vikum Kalhara Chandrathilaka, a BICT (Hons) undergraduate and full-stack developer based in Sri Lanka.

**Live site:** https://vikumkalhara.free.nf/

<img width="1083" height="898" alt="image" src="https://github.com/user-attachments/assets/a9e42d79-70e1-402f-aa36-781a48ca90c3" />
<img width="1482" height="687" alt="image" src="https://github.com/user-attachments/assets/9edab859-93a8-4870-9d5d-b11f58d68210" />
<img width="1520" height="708" alt="image" src="https://github.com/user-attachments/assets/38472aa8-9006-42cd-a4a3-6511cfa642c8" />
<img width="1470" height="897" alt="image" src="https://github.com/user-attachments/assets/692e2b9a-68fb-4a03-a3cc-8eef0ff2cde9" />
<img width="1737" height="877" alt="image" src="https://github.com/user-attachments/assets/0a883ca1-c67b-4585-890a-4516a27b05aa" />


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

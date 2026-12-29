# Vikum Kalhara Portfolio

A responsive personal portfolio website for Vikum Kalhara Chandrathilaka, a BICT (Hons) undergraduate and full-stack developer based in Sri Lanka.

**Primary site:** https://vikumkalhara.com.lk/  
**Secondary domain (301 redirected):** http(s)://vikumkalhara.free.nf/ → https://vikumkalhara.com.lk/

## Highlights

- Preserves the original cosmic dark/cyan/violet visual design, frosted glass navbar, and 3D hero carousel
- All images (local + previously external Google Drive images) compressed to high-resolution **WebP** and self-hosted in `pic/` and `pic/drive/` for fast, reliable loading with zero broken external links
- Dual-domain 301 redirects (`vikumkalhara.free.nf`, `www.vikumkalhara.com.lk`, legacy `vikumkalhara.shop` → `https://vikumkalhara.com.lk`)
- Fast non-blocking loader, lazy-loaded below-the-fold images, deferred scripts, and lazy-loaded Tawk.to live chat
- Fixed JavaScript runtime errors (`cursorRing`/`cursorDot`, chat button crash, `.cosmic-text` parallax displacement, overlapping floating buttons)
- SEO metadata, Open Graph, Twitter Card, Schema.org JSON-LD, `robots.txt`, and `sitemap.xml`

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
```

## Run Locally

Use a local HTTP server so the JSON files load correctly (the `<head>` domain redirect automatically ignores `localhost` and `127.0.0.1`):

```powershell
cd "E:\Education\Important Projects\Projects\Portfolio\htdocs"
python -m http.server 8000
```

Open http://localhost:8000 in a browser.

## Deployment (Replacing Live Root Folder)

1. Upload **all files and folders inside `htdocs/` EXCEPT `.git/`** to your web hosting root folder.
2. Confirm `.htaccess` (a hidden dotfile) is uploaded.

### If `vikumkalhara.free.nf` Uses a Separate Hosting Folder

If both domains point to the **same `htdocs` folder**, the included `.htaccess` handles everything automatically.

If `vikumkalhara.free.nf` has its **own separate `htdocs` folder**, create an `.htaccess` inside that folder with:

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteRule ^(.*)$ https://vikumkalhara.com.lk/$1 [L,R=301]
</IfModule>
```

### Post-Deployment Checklist

1. Verify `http://vikumkalhara.free.nf/` and `https://vikumkalhara.free.nf/` redirect (301) to `https://vikumkalhara.com.lk/`.
2. Verify `http://vikumkalhara.com.lk/` and `http://www.vikumkalhara.com.lk/` redirect to `https://vikumkalhara.com.lk/`.
3. Submit `https://vikumkalhara.com.lk/sitemap.xml` in Google Search Console.
4. Test speed using https://pagespeed.web.dev/.

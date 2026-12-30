# Winnipeg Top Media

The website of Winnipeg Top Media, [winnipegtopmedia.ca](https://winnipegtopmedia.ca/), in English and French. Commercial video production comes first, followed by web development, full-stack development, photography and printing services.

## See it on your computer

The pages are finished files. There is nothing to install or build.

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Addresses start at the root of the site, so serve the folder instead of opening a file directly.

## Where things live

| Place | What it holds |
|---|---|
| `index.html`, `fr/index.html` | The homepage in each language |
| `services/`, `fr/services/` | The five core services and the specialist services behind them |
| `production-brief/`, `fr/plan-de-production/` | One film worked out in full, from the idea to the files |
| `industries/`, `fr/secteurs/` | 34 industries |
| `contact/`, `fr/contact/` | The enquiry |
| `media/`, `clients/`, `og/` | Photographs, client marks and sharing pictures |
| `assets/` | Fonts, styles and scripts. File names carry a fingerprint, so a changed file gets a new name |
| `sitemap.xml`, `robots.txt`, `llms.txt` | For search engines and assistants |
| `CNAME`, `_headers`, `_redirects` | Domain, security headers and older addresses that still work |

## Good to know

- Every English page has a French twin, and each links to the other.
- The enquiry writes a message in the visitor's own browser and opens it in their own email. Nothing is stored on a server.
- After changing a page, check both languages, the sitemap and one phone width.

## Not in this repository

Original photographs, the tool that applies site-wide edits, working notes, and any password or key.

© Winnipeg Top Media. All rights reserved.

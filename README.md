# Subhanshu’s portfolio

## Run locally

1. Install Node.js 20.9 or later and run `npm install`.
2. Run `npm run dev` and open [localhost:3000](http://localhost:3000).
3. Run `npm run build` for a production export in `out/`. Use `npm run preview` to serve that export.

## Project structure

| Path | Purpose |
| --- | --- |
| `app/` | Homepage, work index, case studies, About, Thinking, Contact and metadata |
| `components/` | Shared navigation, project media and the original procedural hero artwork |
| `content/projects.ts` | Project metadata, case study sections, media and approval status |
| `content/articles.ts` | Journal categories, article body and related project slugs |
| `content/site.ts` | Positioning, contact, reel, credits and career timeline |

## Update the content

The site serves Clash Display Semibold from Fontshare and Inter Regular from Fontsource locally. The Inter license is included in `public/fonts/`.

- Add approved project files under `public/work/<slug>/`. Use appropriately sized WebP or AVIF images, optimise video for web, include video poster frames and provide captions for meaningful audio.
- In `content/projects.ts`, add a `cover` and optional `gallery` using URLs like `/work/<slug>/cover.webp`. Include intrinsic width, height and meaningful alt text. Set `kind: "video"` for video media with a poster and optional WebVTT caption file. The case study renders the sections you fill in.
- Review role, collaborators, year, deliverables and rights against project records. Change a candidate to `commissioned` or `self-initiated` once ready. Keep documented outcomes and reflections in their corresponding fields.
- Add a journal entry in `content/articles.ts` with a unique URL slug, an ISO date, category, introduction, body and optional media and related work. The journal index and article route are generated on rebuild.
- Fill in email, location, social profile URLs and approved credits in `content/site.ts`. List verified employment in `journey`, most recent role first, and add confirmed tools, languages or credentials in `qualifications`. Set `reel` to the URL of an approved showreel.

## Discovery and remaining material

The supplied blueprint listed nine project candidates. Four appear on the site. The workspace contained no project artwork, video, portrait, repository, confirmed contact links or employment history. The homepage uses a procedural wire-form study created for the site. Each listed project uses a typographic media placeholder.

| Content | Needed from the owner |
| --- | --- |
| Listed project entries | Approved cover stills, footage or galleries, supporting credits, role and collaborator sign-off, and confirmed years where missing |
| TATA Power EZ Homes | Approved film stills or cuts and confirmation of personal responsibilities across the five films |
| American Tourister and Realme | Specific production scope and approved credit wording |
| boAt | Selection of the strongest individual project |
| About | Verified roles, organisations and dates, and approved clients or studio credits |
| Homepage | Approved reel, poster and captions where required, and public location |
| Thinking | Owner-authored articles or approved visual experiments |
| Contact | Professional email and confirmed Instagram, LinkedIn and optional Behance URLs |

HP, Oliver and Netflix material requires explicit permission before public use. Verify the rights and approvals for all other work before deployment.

## Deploy

1. Complete the content review and remove any candidates that should stay private. Candidate paths are excluded from the sitemap and use noindex, but anyone with the exported URL can open them.
2. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin in the build environment. This enables indexing for approved pages and gives metadata and the sitemap absolute URLs. An unset origin keeps the draft out of search indexing.
3. Run `npm run build` and deploy `out/` to any static host with directory-index support. Configure the host to serve `404.html` for unknown routes.
4. Check the live contact links, project routes, Open Graph preview, `/sitemap.xml` and `/robots.txt`.

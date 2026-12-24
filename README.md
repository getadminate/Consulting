# Adminate website

The live site for getadminate.com. You edit it in a simple form editor (Pages CMS), the files live on GitHub, and Cloudflare Pages builds and hosts it for free. Every save goes live in about a minute.

```
Pages CMS (you edit)  →  GitHub (stores the files)  →  Cloudflare Pages (builds and hosts)
```

Email stays on Google Workspace. Nothing in this setup changes where your mail goes, as long as you follow step 3 carefully.

---

## One-time setup

### 1. GitHub

1. Sign in at github.com (or create a free account).
2. Create a new **private** repository called `adminate-website`, with no README.
3. Upload the files from this folder, or let Claude push them for you.

### 2. Cloudflare Pages

1. Sign up at dash.cloudflare.com (the Free plan is enough).
2. Go to **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**. If the page offers Workers first, use the link at the bottom to continue to Pages.
3. Sign in with GitHub and allow access to `adminate-website` only.
4. Use these build settings:

   | Setting | Value |
   |---|---|
   | Framework preset | None |
   | Build command | `npm run build` |
   | Build output directory | `_site` |
   | Production branch | `main` |

   The Node version is set by the `.node-version` file, so you don't need an environment variable.
5. Select **Save and Deploy**. After a minute or two you get a preview address like `adminate-website.pages.dev`. Check the site there. That address is hidden from Google.

### 3. Domain, keeping Google Workspace email working

Do this only after the preview looks right.

1. In Cloudflare, select **Add a domain**, enter `getadminate.com` and choose the Free plan.
2. Cloudflare copies your existing DNS records. **Before you continue, check that these are in the list.** Compare against your current DNS at your registrar, or the Google Admin console under **Apps → Google Workspace → Gmail**:
   - **MX** records for Google: either one record `smtp.google.com`, or the older set starting `ASPMX.L.GOOGLE.COM` with its four `ALT` records.
   - **TXT** at the root starting `v=spf1 include:_spf.google.com`.
   - **TXT** at `google._domainkey` (your DKIM key), if you set one up.
   - **TXT** at `_dmarc`, if you have one.
   - Any **TXT** `google-site-verification=…` records.

   Add any that are missing, exactly as they are at your registrar. MX and TXT records stay **DNS only** (grey cloud).
3. Cloudflare shows two nameservers. At your domain registrar, replace the current nameservers with these two. It can take from a few minutes to a day to switch.
4. Send yourself a test email from another account once Cloudflare says the domain is **Active**.
5. In your Pages project, go to **Custom domains** → **Set up a custom domain** and add `www.getadminate.com`. Then add `getadminate.com` too.
6. Send the bare domain to www so Google sees one address: go to the domain → **Rules** → **Redirect Rules** → **Create rule** → template **Redirect from root to WWW**, keep the status code **301**, and deploy.

### 4. The editor (Pages CMS)

1. Go to app.pagescms.org and sign in with GitHub.
2. Install the Pages CMS GitHub app on `adminate-website` when asked.
3. Open the repository. The menu on the left has **Insights**, **Pages** and **Settings**.

### 5. Booking link, contact form and Google (when you're ready)

- **Booking page:** in Google Calendar, create an **Appointment schedule** for a 30-minute discovery call and copy its booking page link. In Pages CMS, paste it into **Settings → Contact and links → Booking page link**. Every "Book a discovery call" button then opens it. Left empty, the buttons go to the contact page.
- **Contact form:** until you add a form service, the form opens the visitor's email app with the message filled in. For messages straight to your inbox, create a free form at formspree.io (50 messages a month on the free plan), copy the form's endpoint (`https://formspree.io/f/…`), and paste it into **Settings → Contact and links → Contact form endpoint**.
- **Google Search Console:** add `https://www.getadminate.com`. The DNS option is easiest once the domain is on Cloudflare. Or use the HTML tag option and paste only the code into **Settings → Contact and links → Google Search Console code**. Then submit `https://www.getadminate.com/sitemap.xml` under **Sitemaps**.
- **LinkedIn:** paste the company page and your profile links into the same settings page. They appear in the footer, the contact and about pages, and the business details Google reads.

---

## Everyday edits in Pages CMS

Each **Save** is published. Wait about a minute, then refresh the site. If something looks wrong, go to Cloudflare → your project → **Deployments**, where you can roll back to any earlier version.

| You want to | Go to |
|---|---|
| Add or swap client logos | **Pages → Client logos** |
| Add your photo | **Pages → About page → Founder → Photo** |
| Change words on the home page | **Pages → Home page** |
| Change a service, step or FAQ | **Pages → Services page** |
| Add a key pursuit | **Insights → Key pursuits → Add an entry** |
| Add a client story | **Insights → Client stories** |
| Publish a blog post | **Insights → Blogs** |
| Change your email, location or booking link | **Settings → Contact and links** |
| Change what Google shows for a page | **Settings → Google titles and descriptions** |

### Client logos

1. Open **Pages → Client logos**.
2. Open a logo row, change **Company name**, and upload the file under **Logo**. Use a PNG or SVG with a transparent background, ideally a dark or single-colour version about 80 px tall.
3. Add rows with **+ Add** and drag to reorder. Turn off **Show the logo strip** to hide the whole strip until you have real logos.

Rows without a logo image show a grey placeholder shape. Use only logos you have permission to show.

### Your photo

**Pages → About page → Founder → Photo.** Upload a square or portrait photo at least 800 px wide. Until then the page shows your initials.

### Changing text

Open the page under **Pages**, edit the field and save. Lists such as the FAQ, stages, tags and services can be reordered by dragging, or extended with **+ Add**.

### A new key pursuit

1. **Insights → Key pursuits → Add an entry.**
2. Fill in **Title** and a **Web address** such as `retail-pricing-engine`. It becomes `/insights/key-pursuits/retail-pricing-engine/`.
3. Set **Position in the list** (1 shows first) and fill in the rest. Leave **Headline number** empty if there isn't one.
4. Upload a **Thumbnail image** at about 16:10. Without one, the tile shows the first letter of the title on navy.
5. Write a **Google description** of about 150 characters.
6. Save. The tile, the detail page, the "More key pursuits" links and the sitemap all update.

To take one down without deleting it, turn off **Show on the website**.

### A client story

Open **Insights → Client stories**. The **example-story** entry is a hidden template: copy its structure into a new entry, or edit it and turn on **Show on the website**. The page shows "Stories are on the way" until at least one story is published. Name a client, use their logo or quote them only with their permission.

### A blog post

Each post listed as "Coming soon" already exists under **Insights → Blogs**. To publish one:

1. Open it, write the post in **Post** and set **Publish date**.
2. Turn off **Coming soon** and save.

It gets its own page at `/insights/blogs/<web address>/`, moves to the top of the list and is added to the sitemap. For a brand-new post, use **Add an entry**.

### Images

Uploads go to `src/assets/uploads`. Keep files under 2 MB. Compress large photos at squoosh.app first.

---

## Editing the code yourself (optional)

You need Node.js 20 or later.

```bash
npm install
npm start          # preview at http://localhost:8080, reloads as you edit
npm run build      # builds the site into _site/
```

| File or folder | What it holds |
|---|---|
| `src/_data/*.json` | All page text, settings, logos and Google titles. Same as the Pages CMS forms |
| `src/content/pursuits/` | One Markdown file per key pursuit |
| `src/content/stories/` | One file per client story |
| `src/content/blog/` | One file per blog post |
| `src/*.njk`, `src/insights/*.njk` | Page templates |
| `src/_includes/` | Shared layout, header, footer and the pursuit and post layouts |
| `src/assets/css/site.css` | All styles: colours and fonts are at the top |
| `src/assets/js/site.js` | Menus, stage tracker, counters, logo carousel and contact form |
| `.pages.yml` | The Pages CMS forms. Update it if you add a new field to a content file |
| `src/_headers` | Security headers and caching for Cloudflare |

## What's already set up for search

- A unique title, description and keywords on every page, editable in Settings
- Canonical links, Open Graph and Twitter preview tags, and a share image
- Structured data for Google: business details and services on every page, plus FAQ, breadcrumbs, articles and blog posts
- `sitemap.xml` and `robots.txt`, updated on every build
- Fast static pages, accessible menus and forms, and support for reduced motion

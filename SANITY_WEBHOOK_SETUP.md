# Sanity Webhook & Auto-Redeployment Guide

This document outlines how the Static Site Generation (SSG) pipeline integrates with Sanity CMS to automatically rebuild and pre-render the latest content whenever an article is created, published, or updated.

---

## 1. How the SSG Architecture Works

1. **Build Step (`npm run build`)**:
   - Compiles client bundle with Vite.
   - Compiles SSR entry bundle with Vite SSR.
   - Executes `scripts/prerender.ts`.
   - Queries Sanity using GROQ:
     ```groq
     *[_type == "post"] | order(publishedAt desc) {
       _id,
       title,
       slug,
       publishedAt,
       category,
       excerpt,
       "author": author->{name},
       "mainImage": mainImage.asset->{url},
       body
     }
     ```
   - Pre-renders static HTML for:
     - All core pages (`/`, `/knowledge`, `/insights`, `/guides`, `/claims`, `/blog`, `/life-insurance`, `/privacy-policy`)
     - All 14 commercial insurance product pages (`/product/[slug]`)
     - All 7 industry solution pages (`/industry/[slug]`)
     - All published Sanity blog posts (`/blog/[slug]`)
   - Bakes full article body (headings, paragraphs, lists, images) and Schema.org JSON-LD (`LocalBusiness`, `Article`, `FAQPage`) directly into the raw HTML.
   - Hydrates cleanly on the client with `hydrateRoot` without layout shifts or spinner flashes.

---

## 2. Setting Up the Sanity Webhook

To automatically trigger a rebuild when an article is published or updated in Sanity Studio:

### Step 1: Open Sanity Project Management
1. Navigate to [https://www.sanity.io/manage](https://www.sanity.io/manage).
2. Select your project: **Karwai Risk Management** (Project ID: `xwrcowon`).
3. Click the **API** tab in the top navigation bar.
4. Scroll down to the **Webhooks** section and click **Create webhook**.

### Step 2: Configure Webhook Settings
- **Name**: `Static Site Rebuild Trigger`
- **Description**: `Triggers an automatic SSG rebuild when a blog post is created, updated, or deleted.`
- **URL**: Your Cloud Build / CI / Deployment Webhook URL (e.g. GitHub Actions dispatch webhook, Vercel/Netlify Deploy Hook URL, or Cloud Run Rebuild Hook).
- **Dataset**: `production`
- **Trigger on**:
  - `[x] Create`
  - `[x] Update`
  - `[x] Delete`
- **Filter**:
  ```groq
  _type == "post"
  ```
- **Projections**:
  ```groq
  {
    _id,
    _type,
    "slug": slug.current,
    title
  }
  ```
- **HTTP Method**: `POST`
- **Status**: `Enabled`

### Step 3: Save and Test
- Click **Save**.
- Click **Test Webhook** to send a test payload.
- Once triggered, your deployment pipeline runs `npm run build`, generating the latest static HTML pages within ~30–60 seconds.

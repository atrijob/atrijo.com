# Sanity Studio

Content authoring UI for the blog.

## First-time setup

```bash
cd sanity
npm install
npx sanity init --env       # creates project + dataset, writes .env values
npm run dev                 # http://localhost:3333
```

`sanity init` will fill in your `projectId`. Copy that value to the parent project's `.env` as `SANITY_PROJECT_ID` so the Astro site can fetch your posts.

## Daily writing flow

```bash
cd sanity && npm run dev
```

Write a post in the studio, hit Publish. Trigger a Vercel redeploy (or set up a Sanity webhook → Vercel deploy hook for auto-publish).

## Schema

Currently one type: `post` (title, slug, publishedAt, excerpt, coverImage, body). Edit `schemas/post.ts` to add fields.

# My Blog

A blog app built with Next.js 16 App Router, showing posts, comments,
and authors from the DummyJSON API.

## Live Demo
https://your-app.vercel.app  ← deploy-ku apram

## Features
- Post list with URL-based pagination (`?page=2`)
- Post detail page with comments and author info
- Author pages listing their posts
- Search with a no-JS form (`?q=love`)
- Like button (client component with `useState`)
- Loading skeletons, error pages with retry, custom 404 pages
- Dynamic page titles with `generateMetadata`

## Tech Stack
- Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS
- DummyJSON API

## Run locally
​```bash
npm install
npm run dev
​```
Open http://localhost:3000

## What I learned
- **Metadata:** setting page titles with static `metadata` and dynamic
  `generateMetadata`, plus a title template (`%s | My Blog`) in the root layout.
- **Special files:** `loading.tsx` shows a skeleton while data loads (it wraps the
  page in `<Suspense>`), `error.tsx` catches errors with a "Try again" button
  (must be a client component), and `not-found.tsx` shows a custom 404 when
  `notFound()` is called.
- **TypeScript types:** defining types for API responses (`Post`, `User`,
  `PostsResponse`) caught bugs early, like using an object as an array.
- **Clean API layer:** keeping all fetch logic in `lib/api.ts` with `"use cache"`,
  `res.ok` checks, and returning `null` on 404 so pages stay simple.
- **Server vs Client components:** pages fetch data on the server; only
  interactive parts (like the Like button) use `"use client"`.
- **Parallel fetching:** `Promise.all` for independent requests, sequential
  `await` only when one request needs another's result.
# Website

- Every push to `master` goes live. Other branches only get a preview.
- Vercel skips the build when nothing in `apps/web`, `packages` or the lockfile changed.
- Pages are in `app`, building blocks in `components`, articles in `content`.
- Phone number and email come from `packages/ui-web/src/contact.ts`.
- The build downloads the fonts from Google. If it fails on a font, run it again.

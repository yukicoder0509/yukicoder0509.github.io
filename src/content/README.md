# Maintaining Projects & Talks

Content for the `/projects` and `/talks` pages lives entirely as
folders under this directory — no page component needs to change to
add, edit, or remove an entry.

- `projects/<slug>/` → discovered by `src/data/loadProjects.ts`,
  rendered by `src/pages/Projects.tsx` (list) and
  `src/pages/ProjectDetail.tsx` (detail, at `/projects/<slug>`)
- `talks/<slug>/` → discovered by `src/data/loadTalks.ts`, rendered by
  `src/pages/Talks.tsx` (list) and `src/pages/TalkDetail.tsx` (detail,
  at `/talks/<slug>`)

The folder name **is** the URL slug — there's no separate `id` field
to keep in sync.

## Adding a project

Create `projects/<slug>/` with two files:

`meta.ts`:

```ts
import type { ProjectMeta } from "../../../data/contentTypes";

const meta: ProjectMeta = {
    title: "My Project - A Short Tagline",
    role: "Your role on the project",
    desc: "One or two sentences shown on the list card.",
    order: 40, // see Ordering below
    links: [{ label: "Frontend", url: "https://github.com/..." }],
};

export default meta;
```

`details.md` — plain markdown (GitHub-flavored: tables, task lists,
strikethrough all work), rendered on the detail page in place of the
old placeholder box. No JSX/MDX support — text, headings, lists,
links, and images only.

## Adding a talk

Same pattern under `talks/<slug>/`:

`meta.ts`:

```ts
import type { TalkMeta } from "../../../data/contentTypes";

const meta: TalkMeta = {
    title: "Talk Title",
    event: "Conference Name",
    date: "Mon DD, YYYY", // free-text, shown as "event — date"
    order: 20,
    links: [
        { label: "Slides", url: "https://..." },
        { label: "Recording", url: "https://..." },
    ],
};

export default meta;
```

`details.md` — same as projects.

- `slug` rules: unique, URL-safe (lowercase, hyphens — no spaces or
  slashes), since it's also the folder name.
- `links` labels are free text (not restricted to
  "Slides"/"Recording"/"Frontend"/"Backend").

## Ordering

Both `ProjectMeta` and `TalkMeta` have a required `order: number`.
Display order is ascending by `order`, not folder-creation order or
alphabetical. Use gaps of 10 (10, 20, 30…) so a new entry can be
inserted between two existing ones (e.g. `order: 15`) without
renumbering everything.

## Adding images

Drop the image file directly in the entry's folder and reference it
from `details.md` with a relative path:

```md
![Architecture diagram](./diagram.png)
```

This resolves through Vite's asset pipeline at build time (hashed,
cache-busted) via each entry's `resolveImage` — it is **not** a
`public/`-root-absolute path. Any accepted extension
(`png`/`jpg`/`jpeg`/`gif`/`webp`/`svg`) works. External image URLs
(`https://...`) in markdown are left untouched.

### Cover image

Both projects and talks support an optional cover image shown at the
top of the detail page (and, for talks, on the list card too): add a
file literally named `cover.png` / `cover.jpg` / `cover.jpeg` /
`cover.webp` / `cover.svg` to the entry's folder — no metadata field
needed, it's picked up automatically. Omit it to keep the striped
placeholder box.

## Removing or reordering entries

Delete the entry's folder to remove it. To reorder, edit `order`
values — folder position on disk has no effect on display order.

## Changing the shape of an entry

`ProjectMeta`, `TalkMeta`, and `ContentEntry` live in
`src/data/contentTypes.ts` — the single source of truth. To add a
field:

1. Add it to `ProjectMeta`/`TalkMeta` in `src/data/contentTypes.ts`.
2. Update every existing `meta.ts` (or make the field optional).
3. Update the page(s) that read it (`Projects.tsx`/`Talks.tsx` for
   list-page fields, `ProjectDetail.tsx`/`TalkDetail.tsx` for
   detail-only fields).

Run `npx tsc --noEmit` after — a missing field on an existing entry or
an unused new field both surface as type errors.

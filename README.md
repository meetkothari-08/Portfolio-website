# Meet Kothari · Portfolio

Personal portfolio for Meet Kothari, MS in Management Information Systems at Texas A&M: data platforms, machine learning, recommender systems and analytics.

## Highlights

- **Interactive data terrain hero**: a canvas point cloud that rolls like terrain, rises toward the cursor and ripples on click (static frame when reduced motion is on, paused when off-screen).
- **Decoding headline** that cycles through outcomes like a data stream resolving.
- **Filterable project bento** with cursor spotlight, 3D tilt and a generative data glyph per project; each card opens a detail drawer.
- **Command palette** (`⌘K` / `Ctrl K`, or the Menu button on mobile) to jump to any section or project, copy the email or open the résumé.
- Scroll-linked experience timeline, research section, copy-to-clipboard contact.

## Editing content

All text lives in [`src/data.js`](src/data.js): profile links, projects, experience, publications, education, leadership and skills. Add a project by appending an object to `projects` (pick a `glyph` from `heal`, `diff`, `graph`, `cluster`, `rank`, `galaxy`, `line`, `pareto`, `flow`, `tiers`, `bars`).

Replace `public/MeetKothari-Resume.pdf` to update the résumé every button links to.

## Run locally

```bash
npm install
npm start        # dev server on http://localhost:3000
npm run build    # production build in build/
```

Built with React 18, Framer Motion and React Icons.

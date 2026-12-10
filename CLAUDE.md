# aakansha.world

Personal portfolio. Astro 6, Tailwind v4, GSAP. Deployed to GitHub Pages from
`master` on a custom domain; `public/CNAME` keeps the domain set.

## Writing rules

**Never use an em dash.** Not in rendered copy, not in Markdown content, not in
source comments, and not as `&mdash;`. This is a standing instruction from
Aakansha and it has no exceptions.

Use instead, whichever fits the sentence:

- a colon, where the dash introduced an explanation
  ("the problem isn't the channel: it's the execution")
- a comma, where the clause is an aside
- brackets, where a pair of dashes wrapped a parenthetical
- a middot `·`, in titles and labels ("Aakansha Babu · Marketing Portfolio")
- "to", in a date range ("Mar 2025 to Nov 2025")

En dashes are out too, for the same reason: a long dash of any kind reads as the
thing she asked not to see.

To check before committing, search the source for `\u2014`, `\u2013` and
`&mdash;`, then search `dist/` after a build.

## Figures

Prefer numbers a signed-out visitor can verify, which is what most of the site
shows. A figure that can only come from an account’s own analytics is allowed,
but the copy must say where it came from, so a reader is never misled about what
kind of number they are looking at. No estimates and no guesses either way.
`src/data/channels.ts` records what was read, from where, and on what date; keep
that comment current when the numbers change.

Where a figure belongs to a show, a client or an employer rather than to
Aakansha, the copy must say so plainly. A production credit is not a claim on
the audience the production drew.

## Sample content

The magazine spreads in `src/data/magazine.ts` are placeholder layouts and carry
a visible "sample layout" marker. Drop a page's `sample: true` only when real
work replaces it. Never present invented work as real: the Works section was
rebuilt from scratch in December 2026 precisely because it had been full of
fabricated case studies and invented metrics.

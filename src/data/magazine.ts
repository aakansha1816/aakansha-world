/**
 * Pages of the Works magazine.
 *
 * Everything here is a SAMPLE layout — a demonstration of how a spread looks,
 * not a record of work done for a client. Each page carries a visible "sample"
 * marker for that reason. As real pieces arrive, replace a page's content and
 * drop its `sample: true`; the marker disappears with it.
 *
 * Pages are bound into leaves two at a time, so an even number keeps the book
 * tidy. Page one is the cover.
 */

export type Page =
  | { kind: 'cover'; title: string; subtitle: string; volume: string }
  | { kind: 'statement'; sample?: boolean; eyebrow: string; heading: string; body: string }
  | {
      kind: 'palette';
      sample?: boolean;
      eyebrow: string;
      heading: string;
      body: string;
      swatches: { name: string; hex: string }[];
    }
  | {
      kind: 'grid';
      sample?: boolean;
      eyebrow: string;
      heading: string;
      caption: string;
      tiles: string[];
    }
  | { kind: 'type'; sample?: boolean; eyebrow: string; heading: string; body: string }
  | { kind: 'end'; eyebrow: string; heading: string; body: string };

export const pages: Page[] = [
  {
    kind: 'cover',
    title: 'Selected Work',
    subtitle: 'Aakansha Babu',
    volume: 'Vol. 01',
  },
  {
    kind: 'statement',
    sample: true,
    eyebrow: 'Brand identity',
    heading: 'A mark, and the room it needs.',
    body: 'A sample spread. Identity work sits here — the lockup, its clear space, and the one or two lines explaining what the mark is doing and why it was drawn that way.',
  },
  {
    kind: 'palette',
    sample: true,
    eyebrow: 'Colour',
    heading: 'The palette.',
    body: 'These are this site\u2019s own colours, standing in for a brand palette. A real page would carry the client\u2019s values and the reasoning behind them.',
    swatches: [
      { name: 'Ink', hex: '#25344f' },
      { name: 'Mortuum', hex: '#632024' },
      { name: 'Coffee', hex: '#6f4d38' },
      { name: 'Gold', hex: '#c4931f' },
      { name: 'Tan', hex: '#d5b893' },
      { name: 'Sand', hex: '#e6d2b3' },
    ],
  },
  {
    kind: 'type',
    sample: true,
    eyebrow: 'Typography',
    heading: 'Aa',
    body: 'Playfair Display for headlines, Space Grotesk for everything else. A type page shows the pairing at the sizes it will actually be read at.',
  },
  {
    kind: 'grid',
    sample: true,
    eyebrow: 'Social',
    heading: 'Grid as a layout problem.',
    caption: 'Sample tiles. Drop finished posts in here and the page becomes a real campaign spread.',
    tiles: ['01', '02', '03', '04', '05', '06'],
  },
  {
    kind: 'end',
    eyebrow: 'The rest',
    heading: 'More to come.',
    body: 'Finished pieces replace these sample pages one at a time. Until then, LinkedIn has the short version of the work and the r\u00e9sum\u00e9 has the dates.',
  },
];

/**
 * Figures read off each public source on 10 December 2026, signed out — the
 * numbers any visitor can see, not private Insights or channel analytics.
 *
 * To refresh: open each `url` while signed out, read the figures, update
 * `checked`. If a number cannot be seen without signing in, it does not belong
 * in this file.
 *
 * Where a figure belongs to a show or a client rather than to Aakansha, the
 * panel's `note` says so in as many words. Audience numbers for a production
 * credit are the production's, never the individual's.
 */

export const checked = 'December 2026';

export type Metric = { value: string; label: string };

export type Channel = {
  id: string;
  platform: string;
  display: string;
  context: string;
  url: string;
  /** The one big number on the phone screen. */
  headline: Metric;
  /** Smaller supporting figures. */
  metrics: Metric[];
  /** Optional bar chart. Scaled against the largest bar, so order is free. */
  bars?: { label: string; views: number }[];
  barsLabel?: string;
  note: string;
};

export const channels: Channel[] = [
  {
    id: 'instagram',
    platform: 'Instagram',
    display: '@ashokraja.choreographer',
    context: 'Choreographer · Chennai',
    url: 'https://www.instagram.com/ashokraja.choreographer/',
    headline: { value: '3M', label: 'views, best reel' },
    metrics: [{ value: '19.8K', label: 'followers' }],
    barsLabel: 'Top six reels',
    bars: [
      { label: '3M', views: 3_000_000 },
      { label: '1.9M', views: 1_900_000 },
      { label: '1.6M', views: 1_600_000 },
      { label: '1.3M', views: 1_300_000 },
      { label: '1M', views: 1_000_000 },
      { label: '115K', views: 115_000 },
    ],
    note: 'Four reels past a million views against a 19.8K following.',
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    display: 'Oru Kalavaani 2 Komali',
    context: 'Media Masons Talkies · Tamil web series',
    url: 'https://www.youtube.com/@mediamasonstalkies',
    headline: { value: '217K', label: 'views, episode one' },
    metrics: [
      { value: '~480K', label: 'across six episodes' },
      { value: '50.1K', label: 'channel subscribers' },
    ],
    barsLabel: 'Episodes one to six',
    // YouTube rounds what it displays, so the total above is approximate.
    bars: [
      { label: 'E1', views: 217_000 },
      { label: 'E2', views: 72_000 },
      { label: 'E3', views: 63_000 },
      { label: 'E4', views: 52_000 },
      { label: 'E5', views: 44_000 },
      { label: 'E6', views: 34_000 },
    ],
    note: 'A six-part comedy series I worked behind the scenes on. The views are the series\u2019.',
  },
  {
    id: 'television',
    platform: 'Television',
    display: 'Cooku with Comali · Super Singer',
    context: 'Media Masons · Chennai',
    url: 'https://en.wikipedia.org/wiki/Cooku_with_Comali',
    headline: { value: '6.58M', label: 'impressions, CwC S2 finale' },
    metrics: [
      { value: '8.1', label: 'TVR, that finale' },
      { value: 'Intern', label: 'production side' },
    ],
    // The finale figure is Wikipedia's, for Cooku with Comali season 2, and is
    // the broadcast's own rating. Media Masons produced seasons 1-4 of Cooku
    // with Comali and the Super Singer franchise is one of its properties.
    note: 'Both are Media Masons productions; I worked production-side there as an intern. The rating is the broadcast\u2019s, not mine.',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    display: 'Aakansha Babu',
    context: 'Marketing · Liverpool',
    url: 'https://www.linkedin.com/in/aakansha-babu-39b37a24a',
    headline: { value: '1K', label: 'followers' },
    metrics: [
      { value: '500+', label: 'connections' },
      { value: 'Liverpool', label: 'based in' },
    ],
    note: 'Marketing graduate, University of Liverpool.',
  },
];

/**
 * Figures read off each public profile on 10 December 2026, logged out — the
 * numbers any visitor can see, not private Insights or LinkedIn analytics.
 *
 * To refresh: open each `url` while signed out, read the figures, and update
 * `checked`. If a number cannot be seen without signing in, it does not belong
 * in this file.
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
  /** Optional bar chart, highest first. */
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
    id: 'linkedin',
    platform: 'LinkedIn',
    display: 'Aakansha Babu',
    context: 'Social Media Marketing Lead · Beat Modules',
    url: 'https://www.linkedin.com/in/aakansha-babu-39b37a24a',
    headline: { value: '1K', label: 'followers' },
    metrics: [
      { value: '500+', label: 'connections' },
      { value: 'Liverpool', label: 'based in' },
    ],
    note: 'Marketing graduate, University of Liverpool — now running social at Beat Modules.',
  },
];

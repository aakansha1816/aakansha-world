/**
 * Figures behind the phone in the Works section.
 *
 * Most were read off each public source on 10 December 2026 while signed out:
 * the numbers any visitor can check for themselves. One is not. The Wendi AI
 * post's impression count comes from that page's own analytics, which only an
 * admin can see, and the panel says so on its face.
 *
 * Two rules hold for anything added here:
 *
 * 1. A figure that cannot be verified signed out must be labelled with where
 *    it came from, in the `note`, in words a reader will understand.
 * 2. Where a figure belongs to a show, a client or an employer rather than to
 *    Aakansha, the `note` says that too. A credit on a piece of work is not a
 *    claim on the audience that work reached.
 *
 * To refresh: open each `url`, read the figures, update `checked`.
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
  /**
   * Short form of `note` for the phone screen, which has room for about a
   * line. Keep any statement about where a figure came from: that is the
   * part that stops the number being read as something it is not. The full
   * `note` still runs in the list beside the phone.
   */
  screenNote?: string;
};

export const channels: Channel[] = [
  {
    id: 'instagram',
    platform: 'Instagram',
    display: '@ashokraja.choreographer',
    context: 'Choreographer \u00b7 Chennai',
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
    display: 'Wendi AI',
    context: 'AI HR helpline \u00b7 LinkedIn and TikTok',
    url: 'https://www.linkedin.com/posts/iamwendi_nearly-1400-people-get-fired-every-single-activity-7381675167237873664--hqX',
    headline: { value: '~300K', label: 'impressions, one post' },
    metrics: [
      { value: 'Copy + design', label: 'my work on it' },
      { value: 'LinkedIn + TikTok', label: 'accounts handled' },
    ],
    note: 'I wrote and designed this post for Wendi AI, whose LinkedIn and TikTok I ran alongside my manager. The impression count is the page\u2019s own analytics figure, not a public one.',
    screenNote: 'My copy and design. Impressions from the page\u2019s own analytics.',
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    display: 'Oru Kalavaani 2 Komali',
    context: 'Media Masons Talkies \u00b7 Tamil web series',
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
    display: 'Cooku with Comali \u00b7 Super Singer',
    context: 'Media Masons \u00b7 Chennai',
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
    screenNote: 'I interned production-side. The rating is the show\u2019s.',
  },
];

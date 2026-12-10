/**
 * Public Instagram figures, read off the two profiles' Reels tabs on
 * 10 December 2026. These are the counts Instagram shows to a logged-out
 * visitor — view counts per reel and the follower total — not private
 * Insights numbers like reach, saves or shares.
 *
 * To refresh: open the account's /reels/ tab while logged out, read the play
 * counts off the grid, and update `checked` below. Keep `views` in the same
 * order as the figures appear so `topReels` stays truthful.
 */

export const checked = 'December 2026';

export type Account = {
  handle: string;
  name: string;
  context: string;
  followers: string;
  /** View counts of the most-viewed reels, highest first. */
  topReels: { label: string; views: number }[];
  /** One honest sentence about what the numbers show. */
  note: string;
};

export const accounts: Account[] = [
  {
    handle: 'ashokraja.choreographer',
    name: 'Ashok Raja',
    context: 'Choreographer · Chennai',
    followers: '19.8K',
    topReels: [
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
    handle: 'aakansha.__.babu',
    name: 'Aakansha Babu',
    context: 'Personal account · Liverpool',
    followers: '242',
    topReels: [
      { label: '11.2K', views: 11_200 },
      { label: '5,000', views: 4_996 },
      { label: '4,957', views: 4_957 },
      { label: '4,779', views: 4_779 },
      { label: '3,561', views: 3_561 },
      { label: '2,640', views: 2_640 },
    ],
    note: 'Best reel reached 46× the follower count — almost all of it non-followers.',
  },
];

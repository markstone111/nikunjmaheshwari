export interface LifeMoment {
  id: string;
  imageUrl: string;
  caption?: string;
  date?: string;
  accentColor:
    | 'bg-brutal-green'
    | 'bg-brutal-yellow'
    | 'bg-brutal-pink'
    | 'bg-brutal-blue'
    | 'bg-brutal-purple';
}

/**
 * Life moments rendered on `/beyond_ide`.
 * Photos live in `public/assets/life/` — edit any `caption` or `date` freely below.
 */
export const lifeMomentsData: LifeMoment[] = [
  {
    id: 'life-01',
    imageUrl: '/assets/life/24-shillong-night-rain.jpeg',
    caption: 'Midnight Shillong rain',
    accentColor: 'bg-brutal-blue',
  },
  {
    id: 'life-02',
    imageUrl: '/assets/life/14-cherry-blossom-walk.jpeg',
    caption: 'Cherry blossoms in Shillong',
    accentColor: 'bg-brutal-pink',
  },
  {
    id: 'life-03',
    imageUrl: '/assets/life/19-misty-canyon-rocks.jpeg',
    caption: 'Misty boulders & echoes',
    accentColor: 'bg-brutal-green',
  },
  {
    id: 'life-04',
    imageUrl: '/assets/life/13-first-snowfall-crew.jpeg',
    caption: 'Frozen fingers, first snow',
    accentColor: 'bg-brutal-yellow',
  },
  {
    id: 'life-05',
    imageUrl: '/assets/life/23-rocky-valley-horizon.jpeg',
    caption: 'Chasing quiet horizons',
    accentColor: 'bg-brutal-purple',
  },
  {
    id: 'life-06',
    imageUrl: '/assets/life/04-pine-trail-golden-hour.jpeg',
    caption: 'Pine hills, golden hour',
    accentColor: 'bg-brutal-green',
  },
  {
    id: 'life-07',
    imageUrl: '/assets/life/20-sunlit-stream-crew.jpeg',
    caption: 'Sunlit stream, whole college crew',
    accentColor: 'bg-brutal-yellow',
  },
  {
    id: 'life-08',
    imageUrl: '/assets/life/11-it-freshers-frame.jpeg',
    caption: 'Freshers frame // Dept. of IT',
    accentColor: 'bg-brutal-pink',
  },
  {
    id: 'life-09',
    imageUrl: '/assets/life/10-pines-and-headphones.jpeg',
    caption: 'Pine breeze & early morning vibes',
    accentColor: 'bg-brutal-blue',
  },
  {
    id: 'life-10',
    imageUrl: '/assets/life/22-forest-trail-friends.jpeg',
    caption: 'Woodland trail pause',
    accentColor: 'bg-brutal-purple',
  },
  {
    id: 'life-11',
    imageUrl: '/assets/life/18-chai-stop-squad.jpeg',
    caption: 'Roadside chai stop',
    accentColor: 'bg-brutal-yellow',
  },
  {
    id: 'life-12',
    imageUrl: '/assets/life/12-auditorium-suits-row.jpeg',
    caption: 'Freshers attending freshers',
    date: 'Jun 2024',
    accentColor: 'bg-brutal-blue',
  },
  {
    id: 'life-13',
    imageUrl: '/assets/life/15-misty-morning-portrait.jpeg',
    caption: 'Low fade, Quite mist',
    accentColor: 'bg-brutal-green',
  },
  {
    id: 'life-14',
    imageUrl: '/assets/life/17-riverside-flex.jpeg',
    caption: 'Cold water, high spirits',
    accentColor: 'bg-brutal-pink',
  },
  {
    id: 'life-15',
    imageUrl: '/assets/life/16-hostel-mirror-four.jpeg',
    caption: 'Moments before meeting Meghalaya CM',
    accentColor: 'bg-brutal-purple',
  },
  {
    id: 'life-16',
    imageUrl: '/assets/life/21-cavern-selfie.jpeg',
    caption: 'Underground stone & smiles',
    accentColor: 'bg-brutal-yellow',
  },
  {
    id: 'life-17',
    imageUrl: '/assets/life/09-sleeper-coach-miles.jpeg',
    caption: 'General coach miles',
    accentColor: 'bg-brutal-blue',
  },
  {
    id: 'life-18',
    imageUrl: '/assets/life/05-rooftop-shadow-boxing.jpeg',
    caption: 'Rooftop air, 2am without keyboard',
    accentColor: 'bg-brutal-green',
  },
  {
    id: 'life-19',
    imageUrl: '/assets/life/02-night-transit-turbans.jpeg',
    caption: 'From General Boggy to Netherlands',
    accentColor: 'bg-brutal-purple',
  },
  {
    id: 'life-20',
    imageUrl: '/assets/life/08-sunlit-scarf-smiles.jpeg',
    caption: 'Straight to Varanasi from Shillong',
    accentColor: 'bg-brutal-yellow',
  },
  {
    id: 'life-21',
    imageUrl: '/assets/life/07-aisle-cap-tryon.jpeg',
    caption: 'Weekend aisle detours',
    accentColor: 'bg-brutal-pink',
  },
  {
    id: 'life-22',
    imageUrl: '/assets/life/03-home-frame-smiles.jpeg',
    caption: 'Lil homie & home town noise',
    accentColor: 'bg-brutal-blue',
  },
  {
    id: 'life-23',
    imageUrl: '/assets/life/06-long-hair-chaos.jpeg',
    caption: 'Unfiltered home chaos',
    accentColor: 'bg-brutal-pink',
  },
  {
    id: 'life-24',
    imageUrl: '/assets/life/01-tricolor-park-bench.jpeg',
    caption: '3 Idiots',
    accentColor: 'bg-brutal-green',
  },
  {
    id: 'life-25',
    imageUrl: '/assets/life/25-elevator-throwback-2023.jpeg',
    caption: 'Day one throwback',
    date: 'Jan 2023',
    accentColor: 'bg-brutal-yellow',
  },
];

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
 * Drop personal photos into `public/assets/beyond_ide/` (e.g. `/assets/beyond_ide/nehu-campus.jpg`)
 * and add/replace entries below. Keep captions short (2-5 words) or omit them completely.
 */
export const lifeMomentsData: LifeMoment[] = [
  {
    id: 'life-01',
    imageUrl: '/hero_section_pic.jpeg',
    caption: 'Shillong hills & solar breeze',
    date: '2026',
    accentColor: 'bg-brutal-green',
  },
  {
    id: 'life-02',
    imageUrl:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
    caption: 'Late night hill skies',
    date: '2026',
    accentColor: 'bg-brutal-blue',
  },
  {
    id: 'life-03',
    imageUrl: '/hero_section_pic_2_copy.png',
    caption: 'Off-screen frame',
    date: '2026',
    accentColor: 'bg-brutal-yellow',
  },
  {
    id: 'life-04',
    imageUrl:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80',
    caption: '2 AM build session',
    date: '2026',
    accentColor: 'bg-brutal-pink',
  },
  {
    id: 'life-05',
    imageUrl:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
    caption: 'Hackathon floor energy',
    date: '2025',
    accentColor: 'bg-brutal-purple',
  },
  {
    id: 'life-06',
    imageUrl:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
    caption: 'Northeast trails',
    date: '2025',
    accentColor: 'bg-brutal-green',
  },
];

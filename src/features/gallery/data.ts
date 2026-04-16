export type Category = 'All' | 'Weddings' | 'Portraits' | 'Festivals' | 'Nature';

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  subtitle: string;
  category: Category;
}

export const CATEGORIES: Category[] = ['All', 'Weddings', 'Portraits', 'Festivals', 'Nature'];

export const mockGallery: GalleryImage[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
    title: 'Rohan & Priya Wedding',
    subtitle: 'Pune, 2025',
    category: 'Weddings'
  },
  {
    id: '2',
    url: '/images/portrait.png',
    title: 'Editorial Portrait',
    subtitle: 'Mumbai, 2024',
    category: 'Portraits'
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&q=80&w=800',
    title: 'Neon Nights',
    subtitle: 'Tokyo, 2023',
    category: 'Festivals'
  },
  {
    id: '4',
    url: '/images/hero.png',
    title: 'Sunlit Romance',
    subtitle: 'Goa, 2024',
    category: 'Weddings'
  },
  {
    id: '5',
    url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800',
    title: 'Mountain Sunrise',
    subtitle: 'Himalayas, 2023',
    category: 'Nature'
  },
  {
    id: '6',
    url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=800',
    title: 'Joyful Wedding Ride',
    subtitle: 'Pune, 2025',
    category: 'Weddings'
  },
  {
    id: '7',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
    title: 'Ana & David Wedding',
    subtitle: 'Goa, 2024',
    category: 'Weddings'
  },
  {
    id: '8',
    url: 'https://images.unsplash.com/photo-1534008897995-27a23e859048?auto=format&fit=crop&q=80&w=800',
    title: 'Festival Nights',
    subtitle: 'Prague, 2022',
    category: 'Festivals'
  },
  {
    id: '9',
    url: '/images/profile.png',
    title: 'The Photographer',
    subtitle: 'Studio, 2024',
    category: 'Portraits'
  }
];

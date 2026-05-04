export type Restaurant = {
  id: string;
  name: string;
  cuisine: string[];
  rating: number;
  budget: number;
  location: string;
  image: string;
  matchScore: number;
  lat: number;
  lng: number;
};

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Saffron Leaf',
    cuisine: ['Indian', 'Fine Dining'],
    rating: 4.8,
    budget: 1500,
    location: 'Koregaon Park, Pune',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    matchScore: 98,
    lat: 18.5362,
    lng: 73.8940,
  },
  {
    id: '2',
    name: 'Golden Dragon',
    cuisine: ['Chinese'],
    rating: 4.5,
    budget: 1200,
    location: 'Viman Nagar, Pune',
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800',
    matchScore: 92,
    lat: 18.5679,
    lng: 73.9143,
  },
  {
    id: '3',
    name: 'The Italian Job',
    cuisine: ['Italian', 'Pasta'],
    rating: 4.6,
    budget: 1800,
    location: 'Kalyani Nagar, Pune',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800',
    matchScore: 87,
    lat: 18.5463,
    lng: 73.9033,
  },
  {
    id: '4',
    name: 'Burger Blast',
    cuisine: ['Fast Food', 'American'],
    rating: 4.2,
    budget: 450,
    location: 'Baner, Pune',
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&q=80&w=800',
    matchScore: 85,
    lat: 18.5590,
    lng: 73.7797,
  },
  {
    id: '5',
    name: 'Spice Garden',
    cuisine: ['Indian', 'Thali'],
    rating: 4.4,
    budget: 600,
    location: 'Kothrud, Pune',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800',
    matchScore: 82,
    lat: 18.5074,
    lng: 73.8077,
  },
  {
    id: '6',
    name: 'Dimsum House',
    cuisine: ['Chinese', 'Dimsums'],
    rating: 4.7,
    budget: 900,
    location: 'Aundh, Pune',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800',
    matchScore: 78,
    lat: 18.5580,
    lng: 73.8075,
  },
];

import { Trophy, MapPin, Calendar, Users, Activity, Medal, Sword } from "lucide-react";

export const SPORTS = [
  { id: 'cricket', name: 'Cricket', icon: Trophy },
  { id: 'kabaddi', name: 'Kabaddi', icon: Sword },
  { id: 'soccer', name: 'Soccer', icon: Activity },
  { id: 'basketball', name: 'Basketball', icon: Trophy },
  { id: 'tennis', name: 'Tennis', icon: Medal },
  { id: 'volleyball', name: 'Volleyball', icon: Users },
];

export const TOURNAMENTS = [
  {
    id: 1,
    name: "Urban 5v5 Showdown",
    sport: "Soccer",
    location: "Downtown Sports Complex",
    distance: "1.2 km",
    date: "Feb 24, 2026",
    time: "10:00 AM",
    price: "₹4,000/team",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1000&auto=format&fit=crop",
    spots: "12/16"
  },
  {
    id: 2,
    name: "Midnight Hoops League",
    sport: "Basketball",
    location: "Riverside Court",
    distance: "3.5 km",
    date: "Feb 25, 2026",
    time: "08:00 PM",
    price: "₹3,500/team",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ee2?q=80&w=1000&auto=format&fit=crop",
    spots: "6/8"
  },
  {
    id: 3,
    name: "Spring Open Tennis",
    sport: "Tennis",
    location: "City Club Courts",
    distance: "5.0 km",
    date: "Mar 01, 2026",
    time: "09:00 AM",
    price: "₹1,500/player",
    image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=1000&auto=format&fit=crop",
    spots: "24/32"
  },
  {
    id: 6,
    name: "Gully Cricket Championship",
    sport: "Cricket",
    location: "Sector 4 Grounds",
    distance: "2.1 km",
    date: "Mar 02, 2026",
    time: "08:00 AM",
    price: "₹2,500/team",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=1000&auto=format&fit=crop",
    spots: "10/16"
  },
  {
    id: 7,
    name: "Pro Kabaddi Local League",
    sport: "Kabaddi",
    location: "Community Sports Hall",
    distance: "4.8 km",
    date: "Mar 04, 2026",
    time: "06:00 PM",
    price: "₹1,000/team",
    image: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?q=80&w=1000&auto=format&fit=crop",
    spots: "8/12"
  },
  {
    id: 4,
    name: "Beach Volley Blast",
    sport: "Volleyball",
    location: "Sunny Beach Arena",
    distance: "8.2 km",
    date: "Mar 05, 2026",
    time: "11:00 AM",
    price: "₹2,500/team",
    image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=80&w=1000&auto=format&fit=crop",
    spots: "8/12"
  },
  {
    id: 5,
    name: "Premier Futsal Cup",
    sport: "Soccer",
    location: "Indoor Arena West",
    distance: "12.0 km",
    date: "Mar 10, 2026",
    time: "06:00 PM",
    price: "₹5,000/team",
    image: "https://images.unsplash.com/photo-1518605348400-437731df73d4?q=80&w=1000&auto=format&fit=crop",
    spots: "Open"
  }
];

export const USER_STATS = {
  played: 12,
  won: 5,
  upcoming: 2
};

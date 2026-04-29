export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  isFeatured?: boolean;
  badge?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Royal Oud Essence",
    category: "Perfume",
    price: 45000,
    originalPrice: 52000,
    image: "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "A luxurious blend of rare oud wood and precious spices for the discerning individual",
    rating: 4.9,
    reviews: 128,
    inStock: true,
    isFeatured: true,
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "Velvet Rose Parfum",
    category: "Perfume",
    price: 38000,
    image: "https://images.pexels.com/photos/4652130/pexels-photo-4652130.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Enchanting Bulgarian rose with hints of peony and musk",
    rating: 4.8,
    reviews: 96,
    inStock: true,
    isFeatured: true,
    badge: "Premium"
  },
  {
    id: 3,
    name: "Midnight Amber",
    category: "Perfume",
    price: 42000,
    image: "https://images.pexels.com/photos/4226896/pexels-photo-4226896.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Warm amber and vanilla with exotic oriental notes",
    rating: 4.7,
    reviews: 84,
    inStock: true
  },
  {
    id: 4,
    name: "Silk Hair Elixir",
    category: "Hair Cream",
    price: 18500,
    image: "https://images.pexels.com/photos/3783945/pexels-photo-3783945.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Intensive repair treatment for silky, manageable hair",
    rating: 4.9,
    reviews: 156,
    inStock: true,
    isFeatured: true,
    badge: "Top Rated"
  },
  {
    id: 5,
    name: "Argan Gold Serum",
    category: "Hair Cream",
    price: 22000,
    image: "https://images.pexels.com/photos/4465126/pexels-photo-4465126.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Pure Moroccan argan oil blend for ultimate shine",
    rating: 4.8,
    reviews: 203,
    inStock: true
  },
  {
    id: 6,
    name: "Shea Butter Luxury",
    category: "Body Lotion",
    price: 12500,
    image: "https://images.pexels.com/photos/7756122/pexels-photo-7756122.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Rich shea butter formula for deep moisturizing",
    rating: 4.6,
    reviews: 178,
    inStock: true
  },
  {
    id: 7,
    name: "Coconut Dream Body",
    category: "Body Lotion",
    price: 9500,
    image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Tropical coconut essence for soft, glowing skin",
    rating: 4.7,
    reviews: 142,
    inStock: true
  },
  {
    id: 8,
    name: "Jasmine Fragrance Oil",
    category: "Fragrance Oil",
    price: 8500,
    image: "https://images.pexels.com/photos/4652078/pexels-photo-4652078.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Pure jasmine essential oil for aromatherapy",
    rating: 4.9,
    reviews: 89,
    inStock: true
  },
  {
    id: 9,
    name: "Lavender Dreams Oil",
    category: "Fragrance Oil",
    price: 7500,
    image: "https://images.pexels.com/photos/4052404/pexels-photo-4052404.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Calming lavender oil for relaxation and peace",
    rating: 4.8,
    reviews: 134,
    inStock: true
  },
  {
    id: 10,
    name: "Sandalwood Essence",
    category: "Fragrance Oil",
    price: 11000,
    image: "https://images.pexels.com/photos/4652080/pexels-photo-4652080.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Authentic sandalwood oil for meditation and focus",
    rating: 4.7,
    reviews: 67,
    inStock: true
  },
  {
    id: 11,
    name: "Keratin Smooth Cream",
    category: "Hair Cream",
    price: 16500,
    image: "https://images.pexels.com/photos/3993280/pexels-photo-3993280.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Professional keratin treatment for frizz-free hair",
    rating: 4.5,
    reviews: 98,
    inStock: true
  },
  {
    id: 12,
    name: "Ocean Breeze Cologne",
    category: "Perfume",
    price: 28000,
    image: "https://images.pexels.com/photos/4226893/pexels-photo-4226893.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Fresh aquatic notes with citrus and white musk",
    rating: 4.6,
    reviews: 112,
    inStock: true
  }
];

export const categories = [
  { name: "All", count: 12 },
  { name: "Perfume", count: 4 },
  { name: "Hair Cream", count: 3 },
  { name: "Body Lotion", count: 2 },
  { name: "Fragrance Oil", count: 3 }
];
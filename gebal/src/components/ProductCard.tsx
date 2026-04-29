import { motion } from 'framer-motion';
import { ShoppingBag, Star, Heart } from 'lucide-react';
import type { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-navy-900/5 hover:shadow-2xl hover:shadow-royal-600/20 transition-all duration-500 border border-neutral-200 hover:border-royal-600/30">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
          {/* Like Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsLiked(!isLiked)}
            className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
              isLiked 
                ? 'bg-gold-500 text-navy-900' 
                : 'bg-white text-navy-900 hover:bg-gold-500 hover:text-navy-900'
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
          </motion.button>

          {/* Sale Badge */}
          {product.originalPrice && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-royal-600 text-white text-xs font-semibold rounded-full">
              Sale
            </div>
          )}

          {/* Category Badge */}
          <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-navy-900 text-xs font-medium rounded-full">
            {product.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? 'text-gold-500 fill-gold-500'
                      : 'text-neutral-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-navy-900/50 ml-1">({product.reviews})</span>
          </div>

          {/* Name */}
          <h3 className="font-serif text-lg font-semibold text-navy-900 mb-1 group-hover:text-royal-600 transition-colors">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-sm text-navy-900/50 mb-3 line-clamp-2">
            {product.description}
          </p>

          {/* Price & Add to Cart */}
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-semibold text-lg text-navy-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-navy-900/40 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => addToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image
              })}
              className="w-10 h-10 rounded-full bg-gold-500 text-navy-900 flex items-center justify-center shadow-lg shadow-gold-500/25 hover:shadow-xl hover:shadow-gold-500/40 transition-all"
            >
              <ShoppingBag className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
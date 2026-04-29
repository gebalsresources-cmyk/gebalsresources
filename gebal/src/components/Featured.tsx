import { motion } from 'framer-motion';
import { Star, Award, TrendingUp } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function Featured() {
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 3);
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section className="py-24 bg-navy-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-royal-600/50 to-navy-900" />
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.15 }}
        viewport={{ once: true }}
        className="absolute top-20 right-0 w-96 h-96 bg-gold-500 rounded-full blur-[120px]"
      />
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.1 }}
        viewport={{ once: true }}
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-royal-500 rounded-full blur-[100px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-500/10 border border-gold-500/30 text-gold-500 text-sm font-medium rounded-full mb-4">
            <TrendingUp className="w-4 h-4" />
            Best Sellers
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white mb-4">
            Featured Products
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Our most loved products, trusted by hundreds of satisfied customers
          </p>
        </motion.div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group relative"
            >
              <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 hover:border-gold-500/30 transition-all duration-500">
                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent" />
                
                  {/* Featured Badge */}
                  {product.badge && (
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-gold-500 rounded-full">
                      <Award className="w-4 h-4 text-navy-900" />
                      <span className="text-xs font-semibold text-navy-900">{product.badge}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-gold-500 fill-gold-500'
                            : 'text-white/30'
                        }`}
                      />
                    ))}
                    <span className="text-sm text-white/50 ml-1">({product.reviews})</span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-white mb-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-white/50 mb-4 line-clamp-1">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xl text-gold-500">
                      {formatPrice(product.price)}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => addToCart({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image
                      })}
                      className="px-5 py-2.5 bg-gold-500 text-navy-900 font-semibold rounded-full shadow-lg shadow-gold-500/25 hover:shadow-xl transition-all"
                    >
                      Add to Cart
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
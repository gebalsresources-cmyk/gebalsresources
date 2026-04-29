import { motion } from 'framer-motion';
import { ArrowRight, Droplets } from 'lucide-react';

export default function Hero() {
  // 20-second loop timing for ultra-premium cinematic feel
  const LOOP_DURATION = 20;
  
  // Key timing points (normalized 0-1)
  // 0s – 6s: Product enters (0 - 0.3)
  // 4s – 10s: Typography emerges (0.2 - 0.5)
  // 10s – 14s: Final position, CTA appears (0.5 - 0.7)
  // 14s – 18s: Hold + shimmer (0.7 - 0.9)
  // 18s – 20s: Smooth reset (0.9 - 1)

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image - Preserved Original with Minimal Effects */}
      <div className="absolute inset-0">
        <img
          src="/images/face-cream-product.jpg"
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Slight Blur + Depth of Field */}
        <div className="absolute inset-0 backdrop-blur-[3px]" />
        {/* Vignette for Product Focus */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_55%_50%,transparent_25%,rgba(0,0,0,0.55)_100%)]" />
        {/* Gradient for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
      </div>

      {/* Soft Ambient Glow */}
      <motion.div
        animate={{
          opacity: [0.1, 0.15, 0.15, 0.2, 0.1],
          scale: [1, 1.05, 1.05, 1.08, 1]
        }}
        transition={{
          duration: LOOP_DURATION,
          times: [0, 0.3, 0.7, 0.9, 1],
          ease: 'linear',
          repeat: Infinity
        }}
        className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-amber-500/20 rounded-full blur-[180px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full min-h-screen flex items-center">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4 w-full">
          
          {/* Left Side - Text Content with Mask Reveal */}
          <div className="flex-1 z-10 order-2 lg:order-1 lg:pr-8">
            <div className="relative">
              
              {/* Title - Mask Reveal Animation */}
              <div className="overflow-hidden">
                <motion.h1
                  animate={{
                    x: [-400, -200, 0, 0, 0, -400],
                    opacity: [0, 0.3, 1, 1, 1, 0]
                  }}
                  transition={{
                    duration: LOOP_DURATION,
                    times: [0, 0.1, 0.28, 0.85, 0.95, 1],
                    ease: ['easeOut', 'easeOut', 'linear', 'linear', 'easeInOut'],
                    repeat: Infinity
                  }}
                  className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-white leading-tight"
                >
                  Gebal's Glow
                </motion.h1>
              </div>
              
              {/* Title Part 2 */}
              <div className="overflow-hidden">
                <motion.h2
                  animate={{
                    x: [-380, -180, 0, 0, 0, -380],
                    opacity: [0, 0.3, 1, 1, 1, 0]
                  }}
                  transition={{
                    duration: LOOP_DURATION,
                    times: [0, 0.12, 0.3, 0.86, 0.96, 1],
                    ease: ['easeOut', 'easeOut', 'linear', 'linear', 'easeInOut'],
                    repeat: Infinity
                  }}
                  className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold text-amber-400 leading-tight mb-6"
                >
                  Face Cream
                </motion.h2>
              </div>

              {/* Subtitle */}
              <motion.div
                animate={{
                  x: [-250, -100, 0, 0, 0, -250],
                  y: [15, 8, 0, 0, 0, 15],
                  opacity: [0, 0.4, 1, 1, 1, 0]
                }}
                transition={{
                  duration: LOOP_DURATION,
                  times: [0.2, 0.28, 0.4, 0.87, 0.97, 1],
                  ease: ['easeOut', 'easeOut', 'linear', 'linear', 'easeInOut'],
                  repeat: Infinity
                }}
                className="overflow-hidden mb-4"
              >
                <p className="text-lg sm:text-xl text-amber-300 font-medium flex items-center gap-2">
                  <Droplets className="w-5 h-5" />
                  With Extra Vera & Vitamin E
                </p>
              </motion.div>

              {/* Supporting Text */}
              <motion.p
                animate={{
                  x: [-220, -80, 0, 0, 0, -220],
                  y: [15, 8, 0, 0, 0, 15],
                  opacity: [0, 0.4, 1, 1, 1, 0]
                }}
                transition={{
                  duration: LOOP_DURATION,
                  times: [0.22, 0.3, 0.42, 0.88, 0.98, 1],
                  ease: ['easeOut', 'easeOut', 'linear', 'linear', 'easeInOut'],
                  repeat: Infinity
                }}
                className="text-base sm:text-lg text-white/80 leading-relaxed mb-8 max-w-md"
              >
                Moisturizes. Hydrates. Brightens your skin.
              </motion.p>

              {/* Features */}
              <motion.div
                animate={{
                  opacity: [0, 0, 1, 1, 0]
                }}
                transition={{
                  duration: LOOP_DURATION,
                  times: [0, 0.38, 0.5, 0.89, 0.99],
                  ease: 'linear',
                  repeat: Infinity
                }}
                className="flex flex-wrap gap-4 mb-10"
              >
                {['100% Natural', 'Dermatologist Tested', 'All Skin Types'].map((feature, index) => (
                  <motion.div
                    key={feature}
                    animate={{ 
                      opacity: [0, 0, 1, 1, 0],
                      x: [-30, -15, 0, 0, -30]
                    }}
                    transition={{
                      duration: LOOP_DURATION,
                      times: [0, 0.4 + index * 0.01, 0.52 + index * 0.01, 0.9, 0.99],
                      ease: ['easeOut', 'easeOut', 'linear', 'easeInOut'],
                      repeat: Infinity
                    }}
                    className="flex items-center gap-2 text-white/70 text-sm"
                  >
                    <div className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                    {feature}
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Button - Appears at 10s mark */}
              <motion.div
                animate={{
                  scale: [0.7, 0.85, 1, 1, 0.7],
                  opacity: [0, 0, 1, 1, 0],
                  y: [25, 12, 0, 0, 25]
                }}
                transition={{
                  duration: LOOP_DURATION,
                  times: [0, 0.45, 0.55, 0.91, 0.99],
                  ease: ['easeOut', 'easeOut', 'linear', 'easeInOut'],
                  repeat: Infinity
                }}
              >
                <motion.a
                  href="#shop"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-400 text-gray-900 font-semibold rounded-full shadow-lg shadow-amber-400/30 hover:shadow-xl hover:shadow-amber-400/50 transition-all relative overflow-hidden"
                >
                  {/* Button Shine Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={{
                      x: ['-100%', '100%']
                    }}
                    transition={{
                      duration: 3,
                      times: [0, 1],
                      ease: 'easeInOut',
                      repeat: Infinity,
                      repeatDelay: 8
                    }}
                    style={{ transform: 'skewX(-20deg)' }}
                  />
                  <span className="relative z-10">Shop Now</span>
                  <ArrowRight className="w-5 h-5 relative z-10" />
                </motion.a>
              </motion.div>

              {/* Price Tag */}
              <motion.div
                animate={{
                  scale: [0.75, 0.9, 1, 1, 0.75],
                  opacity: [0, 0, 1, 1, 0]
                }}
                transition={{
                  duration: LOOP_DURATION,
                  times: [0, 0.48, 0.58, 0.92, 0.99],
                  ease: ['easeOut', 'easeOut', 'linear', 'easeInOut'],
                  repeat: Infinity
                }}
                className="mt-8 inline-flex items-center gap-2 px-5 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
              >
                <span className="text-white/60 text-sm">Starting at</span>
                <span className="text-amber-400 font-semibold text-xl">₦12,500</span>
              </motion.div>
            </div>
          </div>

          {/* Right Side - Product Image with Looping Animation */}
          <div className="flex-1 relative order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div
              animate={{
                x: ['-140%', '-60%', '0%', '0%', '0%', '-140%'],
                opacity: [0, 0.5, 1, 1, 1, 0]
              }}
              transition={{
                duration: LOOP_DURATION,
                times: [0, 0.12, 0.3, 0.85, 0.95, 1],
                ease: ['easeOut', 'easeOut', 'linear', 'linear', 'easeInOut'],
                repeat: Infinity
              }}
              className="relative"
            >
              {/* Floating Animation Container - Nested for Smooth Loop */}
              <motion.div
                animate={{
                  y: [0, 0, -20, -12, -20, 0]
                }}
                transition={{
                  duration: LOOP_DURATION,
                  times: [0, 0.3, 0.5, 0.7, 0.9, 1],
                  ease: ['linear', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut'],
                  repeat: Infinity
                }}
                className="relative"
              >
                {/* Soft Glow Behind Product */}
                <motion.div 
                  animate={{
                    opacity: [0.15, 0.25, 0.35, 0.35, 0.5, 0.15],
                    scale: [1, 1.08, 1.12, 1.12, 1.15, 1]
                  }}
                  transition={{
                    duration: LOOP_DURATION,
                    times: [0, 0.3, 0.5, 0.85, 0.9, 1],
                    ease: 'linear',
                    repeat: Infinity
                  }}
                  className="absolute inset-0 bg-amber-400/25 blur-3xl scale-110 rounded-full" 
                />
                
                {/* Subtle Shadow */}
                <motion.div
                  animate={{
                    opacity: [0.25, 0.35, 0.45, 0.45, 0.55, 0.25],
                    scaleX: [0.75, 0.9, 1, 1, 1, 0.75]
                  }}
                  transition={{
                    duration: LOOP_DURATION,
                    times: [0, 0.3, 0.5, 0.85, 0.9, 1],
                    ease: 'linear',
                    repeat: Infinity
                  }}
                  className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-4/5 h-7 bg-black/35 rounded-full blur-xl" 
                />
                
                {/* Product Image - Sharp and Dominant */}
                <div className="relative">
                  <motion.img
                    src="/images/face-cream-product.jpg"
                    alt="Gebal's Glow Face Cream"
                    className="w-full max-w-lg lg:max-w-xl xl:max-w-2xl rounded-2xl"
                    style={{
                      filter: 'drop-shadow(0 35px 70px rgba(0,0,0,0.5))'
                    }}
                  />
                  
                  {/* Shimmer Effect on Label - Active 14s-18s */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none"
                    animate={{
                      opacity: [0, 0, 0, 1, 1, 0]
                    }}
                    transition={{
                      duration: LOOP_DURATION,
                      times: [0, 0.5, 0.7, 0.75, 0.88, 1],
                      ease: 'linear',
                      repeat: Infinity
                    }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/12 to-transparent"
                      animate={{
                        x: ['-180%', '180%']
                      }}
                      transition={{
                        duration: 4,
                        times: [0, 1],
                        ease: 'easeInOut',
                        repeat: Infinity,
                        repeatDelay: LOOP_DURATION - 4
                      }}
                      style={{
                        transform: 'skewX(-15deg)',
                        width: '70%'
                      }}
                    />
                  </motion.div>

                  {/* Premium Badge */}
                  <motion.div
                    animate={{
                      scale: [0, 0.8, 1, 1, 0],
                      rotate: [-12, -5, 0, 0, -12],
                      opacity: [0, 0.7, 1, 1, 0]
                    }}
                    transition={{
                      duration: LOOP_DURATION,
                      times: [0, 0.18, 0.32, 0.92, 0.99],
                      ease: ['easeOut', 'easeOut', 'linear', 'easeInOut'],
                      repeat: Infinity
                    }}
                    className="absolute top-6 right-6 bg-amber-400 text-gray-900 px-4 py-2 rounded-full font-semibold text-sm shadow-lg shadow-amber-400/30"
                  >
                    ✓ Premium
                  </motion.div>

                  {/* Subtle Corner Highlight */}
                  <motion.div
                    animate={{
                      opacity: [0, 0, 0.6, 0.6, 0]
                    }}
                    transition={{
                      duration: LOOP_DURATION,
                      times: [0, 0.5, 0.75, 0.88, 1],
                      ease: 'linear',
                      repeat: Infinity
                    }}
                    className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-amber-400/20 to-transparent rounded-tl-2xl"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 12 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.a
          href="#shop"
          className="flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-8 border-2 border-current rounded-full flex justify-center pt-1.5"
          >
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-1.5 bg-amber-400 rounded-full"
            />
          </motion.div>
        </motion.a>
      </motion.div>
    </section>
  );
}

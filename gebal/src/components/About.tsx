import { motion } from 'framer-motion';
import { Shield, Heart, Sparkles, Truck, Award, Linkedin, Mail, Quote } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Quality Assured',
    description: 'Every product undergoes rigorous quality testing to ensure premium standards'
  },
  {
    icon: Heart,
    title: 'Customer First',
    description: 'Your satisfaction is our priority. We go above and beyond for you'
  },
  {
    icon: Sparkles,
    title: 'Authentic Products',
    description: '100% genuine products sourced directly from trusted manufacturers'
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Swift and secure delivery to your doorstep across Nigeria'
  }
];

const teamMembers = [
  {
    id: 1,
    name: 'Gbemisola Adeyemi',
    role: 'Founder & CEO',
    image: '/images/team-1.jpg',
    description: 'Visionary leader driving excellence in beauty and customer experience',
    quote: 'Every product we offer reflects our commitment to quality and elegance.',
    isFounder: true,
    social: {
      linkedin: '#',
      email: 'gbemisola@gebals.com'
    }
  },
  {
    id: 2,
    name: 'Emeka Okonkwo',
    role: 'Operations Lead',
    image: '/images/team-2.jpg',
    description: 'Ensuring seamless operations and timely delivery of all products',
    quote: 'Efficiency and reliability are at the core of everything we do.',
    isFounder: false,
    social: {
      linkedin: '#',
      email: 'emeka@gebals.com'
    }
  },
  {
    id: 3,
    name: 'Adaeze Nwosu',
    role: 'Customer Relations',
    image: '/images/team-3.jpg',
    description: 'Dedicated to providing exceptional support and building lasting relationships',
    quote: 'Our customers deserve the best, and we deliver nothing less.',
    isFounder: false,
    social: {
      linkedin: '#',
      email: 'adaeze@gebals.com'
    }
  },
  {
    id: 4,
    name: 'Oluwaseun Bakare',
    role: 'Product Manager',
    image: '/images/team-4.jpg',
    description: 'Curating premium products that meet the highest standards of quality',
    quote: 'I personally verify every product meets our quality benchmarks.',
    isFounder: false,
    social: {
      linkedin: '#',
      email: 'seun@gebals.com'
    }
  }
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden">
      {/* Brand Story Section */}
      <div className="py-24 bg-neutral-100 relative overflow-hidden">
        {/* Decorative */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.05 }}
          viewport={{ once: true }}
          className="absolute -bottom-20 right-0 w-72 h-72 bg-royal-600 rounded-full blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy-900 text-gold-500 text-sm font-medium rounded-full mb-6">
                <Award className="w-4 h-4" />
                Our Story
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-navy-900 mb-6 leading-tight">
                Redefining Beauty
                <span className="block text-royal-600">with Elegance</span>
              </h2>
              <p className="text-navy-900/70 text-lg leading-relaxed mb-6">
                At Gebals Resources, we believe that beauty is more than skin deep. Founded with a passion for quality and sophistication, we curate the finest perfumes, hair care products, body lotions, and fragrance oils for the discerning individual.
              </p>
              <p className="text-navy-900/70 text-lg leading-relaxed mb-8">
                Our commitment to excellence drives us to source only the most premium products, ensuring that every purchase reflects the luxury and elegance you deserve. Trust, quality, and customer satisfaction form the foundation of our brand.
              </p>

              {/* Tagline */}
              <div className="p-6 bg-gradient-to-r from-navy-900 to-royal-600 rounded-2xl mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl" />
                <Quote className="w-8 h-8 text-gold-500/30 mb-2" />
                <p className="font-serif text-xl text-white italic relative z-10">
                  "Customers Satisfaction Our Watchword"
                </p>
              </div>

              {/* Stats */}
              <div className="flex gap-8">
                <div className="text-center">
                  <div className="font-serif text-4xl font-semibold text-royal-600">5+</div>
                  <div className="text-sm text-navy-900/60 mt-1">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="font-serif text-4xl font-semibold text-royal-600">100%</div>
                  <div className="text-sm text-navy-900/60 mt-1">Authentic</div>
                </div>
                <div className="text-center">
                  <div className="font-serif text-4xl font-semibold text-royal-600">24/7</div>
                  <div className="text-sm text-navy-900/60 mt-1">Support</div>
                </div>
              </div>
            </motion.div>

            {/* Features Grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 gap-6"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group p-6 bg-white rounded-2xl hover:bg-navy-900 transition-all duration-300 shadow-lg shadow-navy-900/5 hover:shadow-xl hover:shadow-royal-600/10"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6 text-navy-900" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-navy-900 mb-2 group-hover:text-white transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-navy-900/60 group-hover:text-white/70 transition-colors">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-24 bg-white relative overflow-hidden">
        {/* Decorative */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.05 }}
          viewport={{ once: true }}
          className="absolute -top-40 -left-40 w-80 h-80 bg-royal-600 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.05 }}
          viewport={{ once: true }}
          className="absolute -bottom-40 -right-40 w-80 h-80 bg-gold-500 rounded-full blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy-900 text-gold-500 text-sm font-medium rounded-full mb-4">
              <Award className="w-4 h-4" />
              Our Team
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-navy-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-navy-900/60 max-w-2xl mx-auto text-lg">
              The people behind our quality and excellence
            </p>
          </motion.div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`group relative ${member.isFounder ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <motion.div
                  whileHover={{ scale: 1.03, y: -5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className={`relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-navy-900/5 transition-all duration-500 hover:shadow-2xl hover:shadow-royal-600/20 ${member.isFounder ? 'ring-2 ring-gold-500/30' : ''}`}
                >
                  {/* Founder Badge */}
                  {member.isFounder && (
                    <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-gold-500 text-navy-900 text-xs font-semibold rounded-full">
                      Founder
                    </div>
                  )}

                  {/* Image Container */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                    
                    {/* Quote on Hover */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="absolute bottom-20 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
                    >
                      <p className="text-white/90 text-sm italic leading-relaxed">
                        "{member.quote}"
                      </p>
                    </motion.div>

                    {/* Social Icons on Hover */}
                    <div className="absolute top-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <motion.a
                        href={member.social.linkedin}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-gold-500 transition-colors"
                      >
                        <Linkedin className="w-4 h-4 text-navy-900" />
                      </motion.a>
                      <motion.a
                        href={`mailto:${member.social.email}`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-gold-500 transition-colors"
                      >
                        <Mail className="w-4 h-4 text-navy-900" />
                      </motion.a>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-serif text-xl font-semibold text-white mb-1">
                      {member.name}
                    </h3>
                    <p className="text-gold-500 font-medium text-sm mb-2">
                      {member.role}
                    </p>
                    <p className="text-white/70 text-sm line-clamp-2">
                      {member.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Team CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-navy-900/60 mb-6">
              Interested in joining our team?
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-3 bg-navy-900 text-white font-medium rounded-full hover:bg-royal-600 transition-colors"
            >
              View Open Positions
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

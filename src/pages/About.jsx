import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RiLeafLine, RiAwardLine, RiMapPin2Line } from '@remixicon/react';

const pillars = [
  {
    icon: <RiLeafLine className="w-8 h-8 text-[#14b8a6]" />,
    title: 'Ethical Sourcing',
    text: 'We partner directly with farmers in Grasse, Cambodia, and Bulgaria to source rose, oud, and lavender under fair-trade agreements.',
  },
  {
    icon: <RiAwardLine className="w-8 h-8 text-[#14b8a6]" />,
    title: 'Master Craftsmanship',
    text: 'Each formula is the result of years of refinement. Our blends adhere to IFRA standards and are tested exclusively on volunteer panels.',
  },
  {
    icon: <RiMapPin2Line className="w-8 h-8 text-[#14b8a6]" />,
    title: 'Parisian Heritage',
    text: 'Since 1997, our atelier on Place Vendôme has been the birthplace of invisible luxury, crafted in the heart of the world\'s fragrance capital.',
  },
];

const About = () => {
  return (
    <div className="bg-[#f5f0e6] min-h-screen">

      {/* Hero */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-end overflow-hidden bg-[#0b2b2f]">
        <motion.img
          src="https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1600&auto=format&fit=crop"
          alt="Maison d'Aura Atelier"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b2b2f] via-[#0b2b2f]/30 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pb-16 w-full text-white">
          <motion.p
            className="text-[#c5a880] text-xs uppercase tracking-[0.4em] font-sans mb-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
          >
            The Heritage
          </motion.p>
          <motion.h1
            className="font-serif text-5xl md:text-7xl font-light tracking-wide text-[#faf8f5] leading-tight m-0 max-w-2xl"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
          >
            Our Story
          </motion.h1>
        </div>
      </section>

      {/* Brand Mission */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans">The Maison</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0b2b2f] tracking-wide leading-snug">
              More Than A Fragrance.
              <span className="  text-[#c5a880]"> A Liquid Identity.</span>
            </h2>
            <p className="text-sm md:text-base font-sans font-light text-[#8b8070] leading-relaxed">
              Maison d'Aura was founded in Paris in 1997 by master perfumer Antoine Laurent and his partner, botanist Elena Voss. Their shared conviction was simple: fragrance should not merely smell beautiful — it should transform the wearer into an entirely new emotional experience.
            </p>
            <p className="text-sm font-sans font-light text-[#8b8070] leading-relaxed">
              Nearly three decades later, the Maison stands as one of the most sought-after independent fragrance houses in the world. With boutiques in Paris, Dubai, Singapore, and New York, each creation is produced in strictly limited batches of fewer than 2,000 bottles per year.
            </p>
            <Link
              to="/shop"
              className="inline-block mt-2 px-8 py-4 border border-[#0b2b2f] hover:bg-[#0b2b2f] hover:text-white text-[#0b2b2f] text-xs uppercase tracking-widest font-sans font-medium transition-all duration-500"
            >
              Explore the Collection
            </Link>
          </div>

          <div className="relative aspect-[3/3] overflow-hidden border border-[#8b8070]/20 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1658647362351-e4bc75c66cfd?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Atelier craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Divider quote */}
      <section className="py-16 bg-[#0b2b2f] text-center px-4">
        <p className="font-serif text-2xl md:text-3xl italic text-[#f5f0e6] font-light max-w-3xl mx-auto leading-relaxed">
          "We do not create fragrances. We build liquid memory, bottled as a lingering, golden signature."
        </p>
        <span className="block text-[11px] uppercase tracking-[0.4em] text-[#c5a880] font-sans mt-5">
          — Team BLNK
        </span>
      </section>

      {/* Three Pillars */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16 space-y-3">
          <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans">Our Core Values</p>
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#0b2b2f] tracking-wide">
            The Three Pillars of the Maison
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              className="bg-[#faf8f5] border border-[#8b8070]/15 p-8 space-y-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              {p.icon}
              <h3 className="font-sans text-xl font-bold tracking-wide text-[#0b2b2f]">{p.title}</h3>
              <p className="text-sm font-sans font-light text-[#8b8070] leading-relaxed">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#faf8f5] border-t border-[#8b8070]/10">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16 space-y-3">
            <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans">The Journey</p>
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#0b2b2f] tracking-wide">
              Milestones of the Maison
            </h2>
          </div>

          <div className="relative pl-8 border-l-2 border-[#c5a880]/30 space-y-12">
            {[
              {
                year: "01",
                event:
                  "BLNK begins with a simple idea — to create modern fragrances inspired by the richness and character of India."
              },
              {
                year: "02",
                event:
                  "Our first signature fragrances take shape, bringing together carefully selected notes with a contemporary approach."
              },
              {
                year: "03",
                event:
                  "BLNK prepares to introduce its first collection — made for those who see fragrance as a part of their identity."
              },
              {
                year: "04",
                event:
                  "Our vision is to build a fragrance brand from India that feels modern, personal and timeless."
              },
              {
                year: "05",
                event:
                  "The journey begins. One scent, one story and one person at a time."
              },
            ].map(({ year, event }) => (
              <div key={year} className="relative">
                <div className="absolute -left-[2.5rem] top-1 w-3.5 h-3.5 rounded-full bg-[#14b8a6] border-2 border-[#f5f0e6]" />

                <p className="text-[11px] uppercase tracking-widest  font-bold text-[#0b2b2f] font-sans mb-1">
                  {year}
                </p>

                <p className="text-sm font-sans font-light text-[#8b8070] leading-relaxed">
                  {event}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;

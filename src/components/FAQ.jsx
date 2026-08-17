import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiAddLine, RiSubtractLine } from '@remixicon/react';

const faqs = [
  {
    question: "Are your fragrances 100% authentic and hand-crafted?",
    answer: "Yes, every BLNK fragrance is masterfully hand-blended, bottled, and sealed in our artisanal facilities in Kannauj, India, using ethically sourced natural ingredients and the finest quality absolutes."
  },
  {
    question: "How long does the scent typically last?",
    answer: "Our fragrances are crafted as Eau de Parfum and Extrait de Parfum concentrations. Depending on your skin chemistry and environmental factors, you can expect a longevity of 8 to 12 hours on skin, and often days on fabrics."
  },
  {
    question: "Do you offer international shipping?",
    answer: "We currently ship to select international destinations. Complimentary express shipping is available on all domestic orders over ₹12,000. Please review our shipping policy at checkout for specific international rates and timelines."
  },
  {
    question: "Can I sample the fragrances before purchasing a full bottle?",
    answer: "Absolutely. We offer an exclusive Discovery Set that includes curated 2ml vials of our best-selling fragrances, allowing you to intimately experience our olfactory profiles before committing to a full-sized bottle."
  },
  {
    question: "Are your products cruelty-free?",
    answer: "Yes, BLNK is strictly cruelty-free. We never test our products or ingredients on animals, and we only collaborate with suppliers who share our commitment to ethical sourcing and sustainability."
  }
];

const FAQItem = ({ faq, isOpen, onClick }) => {
  return (
    <div className="border-b border-[#8b8070]/20">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center py-6 text-left cursor-pointer group outline-none"
      >
        <span className="font-serif text-lg font-bold md:text-xl text-[#0b2b2f] group-hover:text-[#14b8a6] transition-colors pr-8">
          {faq.question}
        </span>
        <span className="text-[#8b8070] shrink-0 transition-transform duration-300">
          {isOpen ? <RiSubtractLine className="w-5 h-5 text-[#14b8a6]" /> : <RiAddLine className="w-5 h-5" />}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 font-sans font-light text-[#8b8070] text-sm md:text-base leading-relaxed pr-8">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 md:py-32 bg-[#faf8f5]">
      <div className="max-w-4xl mx-auto px-4 md:px-8">

        <div className="text-center mb-16 space-y-4">
          <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans">Curiosity & Clarity</p>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-[#0b2b2f] tracking-wide">
            Frequently Asked <span className="text-[#c5a880] font-serif font-bold">Questions</span>
          </h2>
        </div>

        <div className="border-t border-[#8b8070]/20">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              isOpen={index === openIndex}
              onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;

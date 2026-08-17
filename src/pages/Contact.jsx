import { motion } from 'framer-motion';
import { RiMapPin2Line, RiMailLine, RiPhoneLine } from '@remixicon/react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#f5f0e6] pt-28 md:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans">Connect With Us</p>
          <h1 className="font-serif text-4xl md:text-5xl font-light text-[#0b2b2f] tracking-wide m-0">
            CLIENT CONCIERGE
          </h1>
          <p className="text-sm font-sans font-light text-[#8b8070] leading-relaxed">
            Whether you require an olfactory consultation or assistance with an existing order, the Maison's dedicated advisors are at your disposal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24">
          
          {/* Contact Form */}
          <div className="bg-[#faf8f5] border border-[#8b8070]/15 p-8 md:p-12 shadow-sm">
            <h3 className="font-serif text-2xl tracking-wide text-[#0b2b2f] mb-8">Send an Inquiry</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-sans text-[#8b8070] font-medium block">First Name</label>
                  <input type="text" required className="w-full bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6] transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-sans text-[#8b8070] font-medium block">Last Name</label>
                  <input type="text" required className="w-full bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6] transition-colors" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-sans text-[#8b8070] font-medium block">Email Address</label>
                <input type="email" required className="w-full bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6] transition-colors" />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-sans text-[#8b8070] font-medium block">Inquiry Type</label>
                <select className="w-full bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6] transition-colors cursor-pointer">
                  <option>Order Status / Tracking</option>
                  <option>Fragrance Consultation</option>
                  <option>Returns & Exchanges</option>
                  <option>Press & Media</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-sans text-[#8b8070] font-medium block">Message</label>
                <textarea rows="5" required className="w-full bg-white border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6] transition-colors resize-none"></textarea>
              </div>

              <button type="submit" className="w-full py-4 bg-[#0b2b2f] text-white hover:bg-[#14b8a6] text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300 cursor-pointer shadow-lg mt-4">
                Submit Inquiry
              </button>
            </form>
          </div>

          {/* Contact Details & Boutiques */}
          <div className="space-y-12">
            
            <div className="space-y-8">
              <h3 className="font-serif text-2xl tracking-wide text-[#0b2b2f] border-b border-[#8b8070]/20 pb-4">Contact Information</h3>
              
              <div className="flex items-start gap-4">
                <RiMailLine className="w-6 h-6 text-[#14b8a6] mt-1" />
                <div>
                  <p className="text-[11px] uppercase tracking-widest font-sans text-[#8b8070] mb-1">Email</p>
                  <a href="mailto:concierge@maisondaura.com" className="text-sm font-sans text-[#0b2b2f] hover:text-[#14b8a6] transition-colors">concierge@maisondaura.com</a>
                  <p className="text-xs text-[#8b8070] font-sans mt-1 italic">Responses within 24 hours.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <RiPhoneLine className="w-6 h-6 text-[#14b8a6] mt-1" />
                <div>
                  <p className="text-[11px] uppercase tracking-widest font-sans text-[#8b8070] mb-1">Telephone</p>
                  <a href="tel:+33123456789" className="text-sm font-sans text-[#0b2b2f] hover:text-[#14b8a6] transition-colors">+33 1 23 45 67 89</a>
                  <p className="text-xs text-[#8b8070] font-sans mt-1 italic">Monday – Friday, 9:00 AM – 6:00 PM CET.</p>
                </div>
              </div>
            </div>

            <div className="space-y-6 pt-4 border-t border-[#8b8070]/20">
              <h3 className="font-serif text-2xl tracking-wide text-[#0b2b2f]">Flagship Boutiques</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <h4 className="font-serif text-lg text-[#c5a880]">Paris</h4>
                  <p className="text-sm font-sans font-light text-[#8b8070] leading-relaxed">
                    12 Place Vendôme<br />
                    75001 Paris, France<br />
                    Open Mon-Sat, 10am - 7pm
                  </p>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-serif text-lg text-[#c5a880]">New York</h4>
                  <p className="text-sm font-sans font-light text-[#8b8070] leading-relaxed">
                    845 Madison Avenue<br />
                    New York, NY 10021<br />
                    Open Mon-Sun, 10am - 6pm
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;

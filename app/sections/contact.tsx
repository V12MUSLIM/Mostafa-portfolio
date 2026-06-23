"use client";

import { motion } from "framer-motion";

// DRY Principle: Easy to update placeholders when the client provides them
const contactLinks = [
  {
    id: "phone",
    label: "Direct / WhatsApp",
    value: "+20 10 2860 8911",
    href: "https://wa.me/201028608911", // Already perfect!
    bgColor: "bg-[#FFDE59]", 
    rotation: "-rotate-1",
  },
  {
    id: "email",
    label: "Email",
    value: "moustafalee27@gmail.com", 
    href: "mailto:moustafalee27@gmail.com", // ✅ Added mailto: protocol
    bgColor: "bg-pink-400", 
    rotation: "rotate-1",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "www.linkedin.com/in/mustafa-mohammed22", 
    href: "https://www.linkedin.com/in/mustafa-mohammed22", // ✅ Added https:// protocol
    bgColor: "bg-blue-400", 
    rotation: "-rotate-2",
  },
];

export default function Contact() {
  return (
    <section 
      id="contact" 
      className="w-full py-24 px-6 md:px-16 bg-[#FBFBF0] border-b-4 border-black flex flex-col items-center justify-center relative overflow-hidden"
    >
      {/* Background brutalist decoration */}
      <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-black rounded-full opacity-5 blur-2xl pointer-events-none"></div>

      <div className="max-w-4xl w-full text-center relative z-10">
        
        <h2 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-black mb-6 leading-none">
          Let's <br /> <span className="text-black text-shadow-brutal">Deploy.</span>
        </h2>
        
        <p className="text-xl md:text-2xl font-bold mb-16 text-black max-w-2xl mx-auto">
          Currently open for new opportunities. Whether you need a robust Flutter application or want to discuss AI integration, I'm ready to build.
        </p>

        {/* Contact Links Grid */}
        <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 md:gap-8">
          {contactLinks.map((contact, index) => (
            <motion.div
              key={contact.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              whileHover={{ 
                scale: 1.05, 
                rotate: 0, 
                boxShadow: "8px 8px 0px 0px rgba(0,0,0,1)" 
              }}
              whileTap={{ scale: 0.95, boxShadow: "2px 2px 0px 0px rgba(0,0,0,1)" }}
              className={`flex-1 ${contact.bgColor} ${contact.rotation} border-4 border-black p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-transform duration-200`}
            >
              <a 
                href={contact.href} 
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center h-full text-black outline-none"
              >
                <span className="text-sm font-extrabold uppercase tracking-widest mb-3 border-b-2 border-black pb-1">
                  {contact.label}
                </span>
                <span className="text-xl md:text-2xl font-black break-all text-center">
                  {contact.value}
                </span>
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
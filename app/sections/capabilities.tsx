"use client";

import { motion } from "framer-motion";

// DRY Principle: Abstracting the capabilities into an array.
const capabilitiesData = [
  {
    id: "01",
    title: "Intelligent Mobile Apps",
    description: "Combining cross-platform Flutter development with AI concepts to build smart, adaptive, and future-proof mobile experiences.",
    highlight: "Flutter + AI",
    bgColor: "bg-white",
    textColor: "text-black",
  },
  {
    id: "02",
    title: "Real-Time Interfaces",
    description: "Architecting fluid communication UIs with reliable state management, inspired by industry standards like WhatsApp.",
    highlight: "WebSockets & UI",
    bgColor: "bg-blue-500",
    textColor: "text-white",
  },
  {
    id: "03",
    title: "Location-Aware Services",
    description: "Implementing complex geolocation tracking and interactive mapping for specialized regional or logistics applications.",
    highlight: "Maps & GPS",
    bgColor: "bg-pink-400",
    textColor: "text-black",
  },
  {
    id: "04",
    title: "Productivity Systems",
    description: "Designing robust CRUD applications with secure local storage and highly responsive user interactions.",
    highlight: "State & Storage",
    bgColor: "bg-[#FFDE59]", // Yellow
    textColor: "text-black",
  },
];

export default function Capabilities() {
  return (
    <section 
      id="capabilities" 
      className="w-full py-24 px-6 md:px-16 bg-black text-white border-b-4 border-black"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Brutalist Header */}
        <div className="mb-16 border-l-8 border-[#FFDE59] pl-6 md:pl-10">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
            What I <br /> Can Build
          </h2>
          <p className="mt-6 text-xl font-bold max-w-xl text-gray-300">
            Translating academic AI research and modern Flutter engineering into tangible, scalable mobile solutions.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {capabilitiesData.map((cap, index) => (
            <motion.div
              key={cap.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.02, 
                boxShadow: "8px 8px 0px 0px rgba(255,222,89,1)" // Yellow brutalist shadow on hover
              }}
              className={`relative flex flex-col p-8 md:p-10 border-4 border-white ${cap.bgColor} ${cap.textColor} transition-all duration-200`}
            >
              <div className="flex justify-between items-start mb-8">
                <span className="text-5xl font-black tracking-tighter opacity-80">
                  {cap.id}
                </span>
                <span className={`border-2 px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px] ${cap.textColor === 'text-white' ? 'border-white shadow-white' : 'border-black shadow-black'}`}>
                  {cap.highlight}
                </span>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-black uppercase leading-none mb-4">
                {cap.title}
              </h3>
              
              <p className="font-bold text-lg leading-snug opacity-90 mt-auto">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Call to Action Banner inside the section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-white text-black border-4 border-white p-6 md:p-10 flex flex-col md:flex-row justify-between items-center shadow-[12px_12px_0px_0px_rgba(255,105,180,1)]"
        >
          <h4 className="text-2xl md:text-3xl font-black uppercase mb-4 md:mb-0">
            Have a specific idea?
          </h4>
          <a 
            href="#contact" 
            className="bg-black text-white border-4 border-black px-8 py-4 font-black uppercase text-lg shadow-[4px_4px_0px_0px_rgba(255,222,89,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            Let's Discuss Architecture
          </a>
        </motion.div>

      </div>
    </section>
  );
}
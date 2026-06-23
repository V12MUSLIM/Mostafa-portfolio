"use client"; // Required for Framer Motion in Next.js App Router

import { motion } from "framer-motion";

// 1. DRY Principle: Store data in an array so the UI component remains clean.
const projectsData = [
  {
    id: "01",
    title: "Luxor Geo-Explorer",
    category: "Graduation Project",
    description:
      "A location-based service application focused on the Luxor region. Built to explore practical implementations of geolocation tracking, interactive map UI, and spatial data handling.",
    techStack: ["Flutter", "Dart", "Geolocation"],
    bgColor: "bg-blue-400",
    shadowColor: "rgba(0,0,0,1)",
    rotation: "-rotate-2", // Playful offset
  },
  {
    id: "02",
    title: "Sync Chat Interface",
    category: "Communication UI",
    description:
      "A responsive messaging application architecture mirroring industry-standard platforms (like WhatsApp). Focuses on fluid scrolling, message state rendering, and real-time UI updates.",
    techStack: ["Flutter", "UI/UX", "State Management"],
    bgColor: "bg-pink-400",
    shadowColor: "rgba(0,0,0,1)",
    rotation: "rotate-2",
  },
  {
    id: "03",
    title: "TaskFlow Architecture",
    category: "Productivity System",
    description:
      "A robust task management system built to handle local state efficiently. Demonstrates core CRUD operations, data persistence concepts, and clean user interface design.",
    techStack: ["Flutter", "Local Storage", "Dart"],
    bgColor: "bg-[#FFDE59]", // Matching the Hero yellow
    shadowColor: "rgba(0,0,0,1)",
    rotation: "-rotate-1",
  },
];

export default function Projects() {
  return (
    <section 
      id="projects" 
      className="w-full py-24 px-6 md:px-16 bg-[#FBFBF0] border-b-4 border-black overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-black leading-none">
              Selected <br /> <span className="text-black text-shadow-brutal">Works</span>
            </h2>
          </div>
          <div className="bg-black text-white border-4 border-black px-6 py-3 font-bold uppercase shadow-[4px_4px_0px_0px_rgba(255,105,180,1)]">
            
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-8 mt-12">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              // Framer Motion properties for playful interaction
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.03, 
                rotate: 0, // Straighten out on hover
                boxShadow: `12px 12px 0px 0px ${project.shadowColor}` 
              }}
              whileTap={{ scale: 0.98, boxShadow: `2px 2px 0px 0px ${project.shadowColor}` }}
              className={`relative flex flex-col p-6 border-4 border-black ${project.bgColor} ${project.rotation} shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-transform duration-200 cursor-pointer h-full`}
            >
              
              {/* Project Number Batch */}
              <div className="absolute -top-5 -right-5 bg-white text-black border-4 border-black w-12 h-12 flex items-center justify-center font-black text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                {project.id}
              </div>

              <span className="text-sm font-extrabold uppercase tracking-widest mb-2 border-b-2 border-black pb-1 inline-block w-max">
                {project.category}
              </span>
              
              <h3 className="text-3xl font-black uppercase leading-tight mb-4 mt-2">
                {project.title}
              </h3>
              
              <p className="text-black font-bold mb-8 grow leading-snug text-sm md:text-base">
                {project.description}
              </p>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.techStack.map((tech) => (
                  <span 
                    key={tech} 
                    className="bg-black text-white border-2 border-black px-3 py-1 text-xs font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
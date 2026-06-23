import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] grid grid-cols-1 md:grid-cols-2 bg-[#FBFBF0] text-black overflow-hidden">

      {/* LEFT COLUMN - TEXT CONTENT */}
      {/* order-2 on mobile (shows after image), order-1 on md+ (left column) */}
      <div className="flex flex-col justify-center px-6 py-12 md:px-16 md:py-24 z-10 order-2 md:order-1">
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.9] mb-8 tracking-tighter">
          Building <br />
          The <br />
          <span className="text-white" style={{ textShadow: '3px 3px 0px #000' }}>Future</span> <br />
          of Mobile AI
        </h1>
        
        <p className="text-base md:text-xl font-medium mb-10 text-black/80 leading-relaxed max-w-md">
          Specialized in creating robust, cross-platform mobile experiences with Flutter, integrated with cutting-edge Artificial Intelligence capabilities.
        </p>
        
        <div className="flex flex-wrap gap-4">
          <a 
            href="#projects" 
            className="bg-black text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,222,89,1)] hover:shadow-[1px_1px_0px_0px_rgba(255,222,89,1)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-150 font-black px-6 py-3 uppercase text-sm tracking-widest"
          >
            Explore Projects
          </a>
          <a 
            href="#capabilities" 
            className="bg-transparent text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-150 font-black px-6 py-3 uppercase text-sm tracking-widest"
          >
            What can i do
          </a>
        </div>
      </div>

      {/* RIGHT COLUMN - HERO GRAPHIC */}
      {/* order-1 on mobile (shows first), order-2 on md+ (right column) */}
      <div className="relative flex justify-center items-center min-h-[50vh] md:min-h-full bg-white/40 p-8 md:p-12 order-1 md:order-2">

        <div
          className="absolute top-8 right-8 w-20 h-20 bg-yellow-300 border-2 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hidden md:block"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-12 left-8 w-12 h-12 bg-pink-400 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hidden md:block"
          aria-hidden="true"
        />

        <div className="relative w-full h-full min-h-[40vh] md:min-h-[70vh]">
          <Image 
            src="/hero-graphic.jpeg"
            alt="Developer showcasing mobile apps: To Do App, Location Finder, and Chat Interface."
            layout="fill"
            objectFit="contain"
            className="z-10 drop-shadow-xl md:drop-shadow-none"
            priority
          />
        </div>
      </div>
    </section>
  );
}
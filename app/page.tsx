import Capabilities from "./sections/capabilities";
import Contact from "./sections/contact";
import Hero from "./sections/hero";
import Projects from "./sections/projects";
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      
     <Hero/>
    <Projects/>
    <Capabilities/>
    <Contact/>
    </div>
  );
}

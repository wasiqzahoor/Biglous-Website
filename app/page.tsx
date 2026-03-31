import FAQ from "./components/home/FAQ";
import Features from "./components/home/Features";
import Hero from "./components/home/Hero";
import Stats from "./components/home/Stats";

export default function Home() {
  return (
    <div className="flex flex-col gap-20">
      {/* Hero Section */}
      <Hero />
      <Stats/>
      <Features/>
      <FAQ/> 
      {/* Future Sections yahan aayenge (Features, Pricing etc) */}
      
    </div>
  );
}
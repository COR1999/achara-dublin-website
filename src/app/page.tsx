import HeroSection from '@/components/sections/HeroSection';
import MenuPreview from '@/components/sections/MenuPreview';
import About from '@/components/sections/About';
import InstagramSection from '@/components/sections/InstagramSection';
import Awards from '@/components/sections/Awards';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="pt-16">
      <HeroSection />
      <MenuPreview />
      <About />
      <InstagramSection />
      <Awards />
      <Contact />
    </div>
  );
}

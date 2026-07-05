import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { Services } from '../components/Services';
import { AboutSection } from '../components/AboutSection';
import { Process } from '../components/Process';
import { WhyUs } from '../components/WhyUs';
import { Projects } from '../components/Projects';
import { BeforeAfter } from '../components/BeforeAfter';
import { Testimonials } from '../components/Testimonials';
import { InstagramSection } from '../components/InstagramSection';
import { FAQ } from '../components/FAQ';
import { ContactSection } from '../components/ContactSection';

export function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <Services />
      <AboutSection />
      <Process />
      <Projects />
      <BeforeAfter />
      <WhyUs />
      <Testimonials />
      <InstagramSection />
      <FAQ />
      <ContactSection />
    </main>
  );
}

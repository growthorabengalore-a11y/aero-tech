import { Seo } from '@/components/ui/Seo';
import { PAGE_SEO } from '@/data/seo';
import { FAQS } from '@/data/chatbot';
import { Hero } from '@/components/sections/Hero';
import {
  AboutPreview,
  CapabilityCards,
  CtaBanner,
<<<<<<< HEAD
=======
  CustomerMarquee,
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
  FaqSection,
  MachineTeaser,
  StatsBand,
  WhyChoose,
} from '@/components/sections/HomeSections';
/* ADDED: client content */
import { IndustryCards } from '@/components/sections/IndustryCards';
import { industries } from '@/data/servicesIndustries';

export default function Home() {
  return (
    <>
      <Seo {...PAGE_SEO.home} withOrg faqs={FAQS} />
      <Hero />
      <AboutPreview />
      <CapabilityCards />
      <StatsBand />
      <MachineTeaser />
<<<<<<< HEAD
=======
      <CustomerMarquee />
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
      <WhyChoose />
      {/* ADDED: client content */}
      <IndustryCards items={industries.items} compact />
      <FaqSection />
      <CtaBanner />
    </>
  );
}

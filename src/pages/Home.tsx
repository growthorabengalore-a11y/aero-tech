import { Seo } from '@/components/ui/Seo';
import { PAGE_SEO } from '@/data/seo';
import { FAQS } from '@/data/chatbot';
import { Hero } from '@/components/sections/Hero';
import {
  AboutPreview,
  CapabilityCards,
  CtaBanner,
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
      <WhyChoose />
      {/* ADDED: client content */}
      <IndustryCards items={industries.items} compact />
      <FaqSection />
      <CtaBanner />
    </>
  );
}

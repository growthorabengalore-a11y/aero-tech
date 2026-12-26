<<<<<<< HEAD
import { useState } from 'react';
=======
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
import {
  LuFactory,
  LuFlaskConical,
  LuPlane,
  LuPlaneTakeoff,
  LuSatellite,
  LuShield,
} from 'react-icons/lu';
import type { IndustryItem } from '@/data/servicesIndustries';
import { Reveal } from '@/components/ui/Reveal';
import { Section, SectionHeading } from '@/components/ui/Section';
import { TiltCard } from '@/components/ui/TiltCard';
<<<<<<< HEAD
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { LuArrowRight } from 'react-icons/lu';
=======
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e

const icons = {
  aerospace: LuPlane,
  defence: LuShield,
  space: LuSatellite,
  aviation: LuPlaneTakeoff,
  industrial: LuFactory,
  research: LuFlaskConical,
};

interface Props {
  items: IndustryItem[];
  intro?: string[];
  compact?: boolean;
}

export function IndustryCards({ items, intro, compact = false }: Props) {
<<<<<<< HEAD
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem | null>(null);

  if (compact) {
    return (
      <>
        <Section tone="tint" labelledBy="home-industries-title" className="si-industries-si si-industries-si--compact">
          <SectionHeading
            id="home-industries-title"
            eyebrow="Industries We Serve"
            icon={LuFactory}
            title="Industries We Serve"
            align="center"
          />
          <div className="si-industry-grid si-industry-grid--compact">
            {items.map((item) => {
              const Icon = icons[item.icon];
              return (
                <Reveal key={item.title} className="si-industry-chip-wrap">
                  <button
                    type="button"
                    className="si-industry-chip"
                    aria-haspopup="dialog"
                    onClick={() => setSelectedIndustry(item)}
                  >
                    <span className="si-industry-chip__icon" aria-hidden="true"><Icon /></span>
                    <span>{item.title}</span>
                  </button>
                </Reveal>
              );
            })}
          </div>
          <div className="si-industries-cta">
            <a className="btn btn--primary" href="/gallery#industries-served">View all industries</a>
          </div>
        </Section>
        <IndustryDetailsModal industry={selectedIndustry} onClose={() => setSelectedIndustry(null)} />
      </>
=======
  if (compact) {
    return (
      <Section tone="tint" labelledBy="home-industries-title" className="si-industries-si si-industries-si--compact">
        <SectionHeading
          id="home-industries-title"
          eyebrow="Industries We Serve"
          icon={LuFactory}
          title="Industries We Serve"
          align="center"
        />
        <div className="si-industry-grid si-industry-grid--compact">
          {items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.title} className="si-industry-chip-wrap">
                <a className="si-industry-chip" href="/gallery#industries-served">
                  <span className="si-industry-chip__icon" aria-hidden="true"><Icon /></span>
                  <span>{item.title}</span>
                </a>
              </Reveal>
            );
          })}
        </div>
        <div className="si-industries-cta">
          <a className="btn btn--primary" href="/gallery#industries-served">View all industries</a>
        </div>
      </Section>
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
    );
  }

  return (
    <Section id="industries-served" tone="white" labelledBy="industries-served-title" className="si-industries-si">
      <SectionHeading
        id="industries-served-title"
        eyebrow="Industries Served"
        icon={LuFactory}
        title="Industries We Serve"
        align="center"
      />
      {intro?.length ? (
        <div className="si-industry-intro">
          {intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      ) : null}
      <div className="si-industry-grid">
        {items.map((item, index) => {
          const Icon = icons[item.icon];
          return (
            <Reveal as="div" key={item.title} className="si-industry-cell" delay={(index % 3) * 0.08}>
<<<<<<< HEAD
              <TiltCard
                className="si-industry-card"
                tabIndex={0}
                onClick={() => setSelectedIndustry(item)}
                aria-haspopup="dialog"
              >
                <img className="si-industry-card__image" src={item.image} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                {item.alternateImage ? (
                  <img className="si-industry-card__image si-industry-card__image--alternate" src={item.alternateImage} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                ) : null}
                <span className="si-industry-icon" aria-hidden="true"><Icon /></span>
                <div className="si-industry-card__content">
                  <h3>{item.title}</h3>
                  <p className="si-industry-card__highlight">{item.highlight}</p>
                  <p className="si-industry-card__details">{item.text}</p>
                </div>
=======
              <TiltCard className="si-industry-card">
                <span className="si-industry-icon" aria-hidden="true"><Icon /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
<<<<<<< HEAD
      <IndustryDetailsModal industry={selectedIndustry} onClose={() => setSelectedIndustry(null)} />
    </Section>
  );
}

interface IndustryDetailsModalProps {
  industry: IndustryItem | null;
  onClose: () => void;
}

function IndustryDetailsModal({ industry, onClose }: IndustryDetailsModalProps) {
  return (
    <Modal open={industry !== null} onClose={onClose} title={industry?.title ?? 'Industry details'}>
      {industry ? (
        <div className="si-industry-dialog">
          <img src={industry.image} alt="" />
          <div>
            <p className="si-industry-dialog__highlight">{industry.highlight}</p>
            <p className="si-industry-dialog__text">{industry.text}</p>
          </div>
          <div className="modal__actions si-industry-dialog__actions">
            <Button to="/gallery#industries-served" onClick={onClose} icon={<LuArrowRight />} magnetic={false}>
              Go to this page
            </Button>
            <Button variant="secondary" onClick={onClose} magnetic={false}>
              Close
            </Button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
=======
    </Section>
  );
}
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e

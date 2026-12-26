import { useState } from 'react';
import {
  LuFactory,
  LuFlaskConical,
  LuPlane,
  LuPlaneTakeoff,
  LuSatellite,
  LuShield,
} from 'react-icons/lu';
import type { IndustryItem } from '@/data/servicesIndustries';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Reveal } from '@/components/ui/Reveal';
import { Section, SectionHeading } from '@/components/ui/Section';

const icons = {
  aerospace: LuPlane,
  defence: LuShield,
  space: LuSatellite,
  aviation: LuPlaneTakeoff,
  industrial: LuFactory,
  research: LuFlaskConical,
};

const industryImages: Record<IndustryItem['icon'], string[]> = {
  aerospace: ['/images/gallery/aero-best%20part%20manufacturing%20(8).jpeg'],
  defence: ['/images/gallery/aero-best%20part%20manufacturing%20(6).jpeg'],
  space: ['/images/gallery/aero-best%20part%20manufacturing%20(7).jpeg'],
  aviation: ['/images/gallery/aero-best%20part%20manufacturing%20(5).jpeg'],
  industrial: [
    '/images/gallery/aero-best%20part%20manufacturing%20(2).jpeg',
    '/images/gallery/aero-best%20part%20manufacturing%20(3).jpeg',
  ],
  research: ['/images/gallery/aero-best%20part%20manufacturing%20(4).jpeg'],
};

interface Props {
  items: IndustryItem[];
  intro?: string[];
  compact?: boolean;
}

function IndustryDetailModal({ item, onClose }: { item: IndustryItem | null; onClose: () => void }) {
  return (
    <Modal open={item !== null} onClose={onClose} title={item?.title ?? 'Industry details'}>
      {item ? (
        <div className="nav-detail">
          <p className="nav-detail__intro">{item.text}</p>
          <div className="modal__actions">
            <Button to="/gallery#industries-served" onClick={onClose} magnetic={false}>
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

export function IndustryCards({ items, intro, compact = false }: Props) {
  const [selected, setSelected] = useState<IndustryItem | null>(null);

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
                  <button type="button" className="si-industry-chip" onClick={() => setSelected(item)}>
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
        <IndustryDetailModal item={selected} onClose={() => setSelected(null)} />
      </>
    );
  }

  return (
    <>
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
              <Reveal as="article" key={item.title} className="si-industry-cell" delay={(index % 3) * 0.08}>
                <div className={`si-industry-card${industryImages[item.icon].length > 1 ? ' si-industry-card--slideshow' : ''}`}>
                  {industryImages[item.icon].map((image, imageIndex) => (
                    <span
                      key={image}
                      className={`si-industry-card__image${imageIndex > 0 ? ' si-industry-card__image--alternate' : ''}`}
                      style={{ backgroundImage: `url("${image}")` }}
                      aria-hidden="true"
                    />
                  ))}
                  <span className="si-industry-card__shade" aria-hidden="true" />
                  <div className="si-industry-card__content">
                    <button
                      type="button"
                      className="si-industry-card__heading"
                      onClick={() => setSelected(item)}
                      aria-label={`View ${item.title} details`}
                    >
                      <span className="si-industry-icon" aria-hidden="true"><Icon /></span>
                      <span className="si-industry-card__title">{item.title}</span>
                    </button>
                    <div className="si-industry-card__preview">
                      <p className="si-industry-card__summary">{item.text}</p>
                      <button type="button" className="si-industry-card__action" onClick={() => setSelected(item)}>
                        View details
                      </button>
                    </div>
                    <div className="si-industry-card__details">
                      <p>{item.text}</p>
                      <button type="button" onClick={() => setSelected(item)}>
                        View details
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>
      <IndustryDetailModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
}

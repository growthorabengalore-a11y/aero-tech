import type { NavItem } from '@/types';

export const NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    to: '/about',
    children: [
      {
        label: 'Company Overview',
        to: '/about#overview',
        description: 'Learn about Aero Platina Technologies, our precision-manufacturing focus and the facility supporting our customer programmes.',
        points: ['Established in 2018 in Bengaluru.', 'Manufacturing support for aerospace, defence and industrial applications.'],
      },
      {
        label: 'Mission and Vision',
        to: '/about#mission-vision',
        description: 'Our mission and vision guide how we build dependable manufacturing capability and long-term customer partnerships.',
        points: ['Deliver precision parts to customer requirements.', 'Develop people, processes and technology for demanding programmes.'],
      },
      {
        label: 'Core Values',
        to: '/about#values',
        description: 'Our values shape the way our team approaches quality, accountability and continuous improvement.',
        points: ['Quality and integrity in every process.', 'Customer focus, teamwork and responsible execution.'],
      },
      {
        label: 'Leadership Team',
        to: '/about#leadership',
        description: 'Meet the team responsible for manufacturing operations, customer coordination and the company’s growth.',
        points: ['Experienced leadership across engineering and production.', 'A hands-on approach to delivery and quality.'],
      },
      {
        label: 'Quality',
        to: '/quality',
        description: 'Explore our quality framework and how inspection, documentation and process controls support consistent delivery.',
        points: ['AS9100D-certified quality management system.', 'Inspection and traceability aligned with customer requirements.'],
      },
    ],
  },
  {
    label: 'Services',
    to: '/capabilities',
    children: [
      {
        label: 'Precision Machining',
        to: '/capabilities#precision-machining',
        description: 'Our CNC machining capability supports complex components and assemblies produced to approved drawings and specifications.',
        points: ['3-axis, 4-axis and 5-axis machining.', 'Prototype, low-volume and production requirements.'],
      },
      {
        label: 'Tooling',
        to: '/capabilities#tooling',
        description: 'We manufacture application-specific tooling to support accurate, repeatable production and assembly.',
        points: ['Production and assembly tooling.', 'Customer-specific design and manufacturing support.'],
      },
      {
        label: 'Jigs and Fixtures',
        to: '/capabilities#jigs-fixtures',
        description: 'Purpose-built jigs and fixtures help locate, hold and inspect parts during manufacturing and assembly.',
        points: ['Machining, drilling and assembly fixtures.', 'Checking fixtures and inspection aids.'],
      },
      {
        label: 'Quality and Metrology',
        to: '/capabilities#quality-metrology',
        description: 'Inspection and measurement activities verify that manufactured parts meet defined dimensional and quality requirements.',
        points: ['Dimensional verification and inspection reporting.', 'First Article Inspection support and traceability.'],
      },
    ],
  },
  {
    label: 'Infrastructure',
    to: '/infrastructure',
    children: [
      {
        label: 'Facility',
        to: '/infrastructure#facility',
        description: 'Our Bengaluru facility brings manufacturing, engineering and inspection activities together in one location.',
        points: ['Located at Hi-Tech Defence & Aerospace Park, Devanahalli.', 'Designed to support precision manufacturing workflows.'],
      },
      {
        label: 'Machinery List',
        to: '/infrastructure#machinery',
        description: 'View the machines and production resources available to support a range of component sizes and manufacturing needs.',
        points: ['CNC machining and supporting shop-floor equipment.', 'Capabilities are applied to approved job requirements.'],
      },
      {
        label: '360° Machine Gallery',
        to: '/infrastructure#machines-360',
        description: 'Explore selected machines through an interactive 360-degree view of the shop floor.',
        points: ['Rotate and inspect machine views.', 'Optimized for desktop and touch screens.'],
      },
      {
        label: 'Quality and Inspection Equipment',
        to: '/infrastructure#inspection',
        description: 'Learn about the inspection resources used to verify dimensions, surface finish and product conformity.',
        points: ['Measurement and inspection equipment.', 'Inspection documentation matched to customer requirements.'],
      },
    ],
  },
  {
    label: 'Industries',
    to: '/gallery',
    children: [
      {
        label: 'Aero Space',
        to: '/gallery#industries-served',
        description: 'Precision-machined components, structural parts and tooling support aerospace manufacturing programmes.',
        points: ['Components made to approved drawings and specifications.', 'Inspection and documentation for demanding supply chains.'],
      },
      {
        label: 'Defense',
        to: '/gallery#industries-served',
        description: 'Manufacturing support for defence platforms and equipment emphasizes dependable performance and process control.',
        points: ['Complex machined parts, housings and assemblies.', 'Specialized tooling and ground-support applications.'],
      },
      {
        label: 'Space',
        to: '/gallery#industries-served',
        description: 'We support space and satellite engineering with application-specific mechanical parts and production fixtures.',
        points: ['Structural elements, brackets and housings.', 'Careful execution where accuracy and traceability matter.'],
      },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_LINKS = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Use', to: '/terms' },
];

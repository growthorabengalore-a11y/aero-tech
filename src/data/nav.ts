import type { NavItem } from '@/types';

export const NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    to: '/about',
    children: [
<<<<<<< HEAD
      {
        label: 'Company Overview',
        to: '/about#overview',
        description: 'Aero Platina Technologies Private Limited is an AS9100D-certified manufacturer established in 2018 at the Hi-Tech Defence and Aerospace Park in Devanahalli, Bengaluru.',
        points: [
          'Manufactures precision-machined components, assemblies and sub-assemblies for aerospace, defence, space and industrial applications.',
          'Provides CNC machining, programming, tooling, jigs, fixtures and inspection support.',
          'Coordinates production and quality processes to support repeatability, traceability and on-time delivery.',
        ],
      },
      {
        label: 'Mission and Vision',
        to: '/about#mission-vision',
        description: 'Our mission and vision guide how we develop manufacturing capability and serve our customers.',
        points: [
          'Mission: Develop reliable, high-quality manufacturing processes and systems for aerospace, defence and space, with a focus on safety, innovation and sustainability.',
          'Vision: Bring technology, quality, systems and people together to meet customer expectations with integrity and social responsibility.',
        ],
      },
      {
        label: 'Core Values',
        to: '/about#values',
        description: 'Six commitments shape our decisions, work and customer relationships.',
        points: [
          'Customer satisfaction',
          'Execution excellence',
          'Quality',
          'Ethical conduct',
          'Accountability',
          'Teamwork',
        ],
      },
      {
        label: 'Leadership Team',
        to: '/about#leadership',
        description: 'The leadership team combines aerospace manufacturing, operations, quality and business experience.',
        points: [
          'Mr. G. Parasurami Reddy — President',
          'Mr. KRM Reddy — Founder and CEO',
          'Mr. Saahith K — Chief Operating Officer',
          'Mr. Chamaraj — VP Operations',
          'Mr. Venu Gopala T — MR and QA/QC Head',
          'Ms. Pragnya K — Chief Financial Officer',
        ],
      },
      {
        label: 'Quality',
        to: '/quality',
        description: 'Aero Platina is certified to AS9100:2016 for manufacturing and supplying precision-machined components and assemblies.',
        points: [
          'Documented processes support contract review, planning, production and inspection.',
          'CMM-backed dimensional inspection and material traceability support customer requirements.',
          'Continual improvement and employee involvement are central to the quality policy.',
        ],
      },
=======
      { label: 'Company Overview', to: '/about#overview' },
      { label: 'Mission and Vision', to: '/about#mission-vision' },
      { label: 'Core Values', to: '/about#values' },
      { label: 'Leadership Team', to: '/about#leadership' },
      { label: 'Quality', to: '/quality' },
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
    ],
  },
  {
    label: 'Services',
    to: '/capabilities',
    children: [
<<<<<<< HEAD
      {
        label: 'Precision Machining',
        to: '/capabilities#precision-machining',
        description: 'CNC machining for precision components, from prototypes and small batches through repeat production.',
        points: [
          '3-axis, 4-axis and 5-axis vertical machining, plus CNC turning.',
          'Supports complex aerospace, defence and industrial components to approved drawings and tolerances.',
          'In-process checks and CMM-backed final inspection are available to customer requirements.',
        ],
      },
      {
        label: 'Tooling',
        to: '/capabilities#tooling',
        description: 'In-house tooling supports accurate, repeatable manufacturing and customer-specific production needs.',
        points: [
          'Aerospace tooling, dedicated production tooling and sub-assembly tools.',
          'Forming tools including rubber-forming, hydroform and stretch-forming tools.',
          'Tooling is manufactured to approved drawings and specifications.',
        ],
      },
      {
        label: 'Jigs and Fixtures',
        to: '/capabilities#jigs-fixtures',
        description: 'Purpose-built jigs and fixtures locate and hold parts consistently during machining, inspection and assembly.',
        points: [
          'Assembly, drilling, milling and machining fixtures.',
          'Checking fixtures, inspection aids and sub-assembly jigs.',
          'Designed around customer drawings and production requirements.',
        ],
      },
      {
        label: 'Quality and Metrology',
        to: '/capabilities#quality-metrology',
        description: 'Inspection and measurement verify that manufactured parts meet drawing, tolerance and customer requirements.',
        points: [
          'CAD-supported CMM and optical measurement, where applicable.',
          'Surface-finish and dimensional verification, including First Article Inspection support.',
          'Inspection reports, quality documentation and traceability.',
        ],
      },
=======
      { label: 'Precision Machining', to: '/capabilities#precision-machining' },
      { label: 'Tooling', to: '/capabilities#tooling' },
      { label: 'Jigs and Fixtures', to: '/capabilities#jigs-fixtures' },
      { label: 'Quality and Metrology', to: '/capabilities#quality-metrology' },
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
    ],
  },
  {
    label: 'Infrastructure',
    to: '/infrastructure',
    children: [
<<<<<<< HEAD
      {
        label: 'Facility',
        to: '/infrastructure#facility',
        description: 'The Devanahalli facility is arranged to support precision manufacturing, inspection and future growth.',
        points: [
          '13,450 sq ft industrial-standard hangar at the Hi-Tech Defence and Aerospace Park.',
          'More than 5,000 sq ft of additional floor area is ready for use.',
          'UPS-backed machines and organised material storage support continuity and traceability.',
        ],
      },
      {
        label: 'Machinery List',
        to: '/infrastructure#machinery',
        description: 'Ten CNC machines provide a mix of multi-axis machining, general milling and turning capacity.',
        points: [
          'Haas 5-axis, 4-axis and 3-axis machining centres.',
          'Hyundai WIA, Maple and Phillips vertical machining centres.',
          'DX 200 CNC lathe for turned components.',
        ],
      },
      {
        label: '360° Machine Gallery',
        to: '/infrastructure#machines-360',
        description: 'Explore interactive machine visualisations to see representative machining and inspection workflows.',
        points: [
          'Rotate and zoom the machine models.',
          'Follow step-by-step views of workholding, machining and inspection.',
          'The models are illustrative representations of the process.',
        ],
      },
      {
        label: 'Quality and Inspection Equipment',
        to: '/capabilities#quality-metrology',
        description: 'The inspection area combines coordinate measurement, optical measurement, surface-finish testing and calibrated gauges.',
        points: [
          'Carl Zeiss Contura G2 3D CMM with CAD-supported measurement.',
          'Omega OPTI-COM VMM 3D optical measuring machine.',
          'Mitutoyo Surftest SJ-210 and calibrated height gauges, verniers, micrometers and gauge-room standards.',
        ],
      },
=======
      { label: 'Facility', to: '/infrastructure#facility' },
      { label: 'Machinery List', to: '/infrastructure#machinery' },
      { label: '360° Machine Gallery', to: '/infrastructure#machines-360' },
      { label: 'Quality and Inspection Equipment', to: '/infrastructure#inspection' },
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
    ],
  },
  {
    label: 'Industries',
    to: '/gallery',
    children: [
<<<<<<< HEAD
      {
        label: 'Aero Space',
        to: '/gallery#industries-served',
        description: 'Manufacturing support for aircraft and aerostructure applications.',
        points: [
          'Precision-machined structural parts, brackets, fittings and housings.',
          'Mechanical assemblies, tooling and production fixtures.',
          'Work is performed to defined drawings, materials, tolerances and inspection requirements.',
        ],
      },
      {
        label: 'Defense',
        to: '/gallery#industries-served',
        description: 'Manufacturing support for defence platforms, equipment and ground-support applications.',
        points: [
          'Complex machined components, equipment housings and mechanical assemblies.',
          'Specialised tooling and ground-support parts.',
          'Focus on controlled processes, dependable performance and consistent product quality.',
        ],
      },
      {
        label: 'Space',
        to: '/gallery#industries-served',
        description: 'Precision manufacturing support for space and satellite engineering programmes.',
        points: [
          'Structural elements, payload-related housings, brackets and interfaces.',
          'Application-specific fixtures and mechanical components.',
          'Careful process execution, accuracy and traceability.',
        ],
      },
=======
      // ADDED: client content
      // { label: 'Industries Served', to: '/gallery#industries-served' },
      { label: 'Aero Space', to: '/gallery?cat=Components#gallery' },
      { label: 'Defense', to: '/gallery?cat=Tooling#gallery' },
      { label: 'Space', to: '/gallery#customers' },
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_LINKS = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Use', to: '/terms' },
];

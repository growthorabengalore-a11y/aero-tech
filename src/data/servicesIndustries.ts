export interface Division {
  number: string;
  title: string;
  icon: 'cnc' | 'assembly' | 'tooling' | 'quality';
  bullets: string[];
  anchor?: string;
}

export interface IndustryItem {
  title: string;
  icon: 'aerospace' | 'defence' | 'space' | 'aviation' | 'industrial' | 'research';
<<<<<<< HEAD
  image: string;
  alternateImage?: string;
  highlight: string;
=======
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
  text: string;
}

export interface ApproachItem {
  lead: string;
  description?: string;
}

export const services = {
  overview: [
    "Aero Platina Technologies Private Limited manufactures precision components and assemblies for aerospace, defence and demanding industrial applications. Its services include CNC machining, aerospace tooling, ground support equipment and quality assurance.",
  ],
  divisions: [
    {
      number: '01',
      title: 'Precision CNC Machining',
      icon: 'cnc',
      bullets: [
        '3-axis, 4-axis and 5-axis CNC machining.',
        'CNC milling, drilling, turning and precision component manufacturing.',
        'Machining of complex aerospace and defence components.',
        'Manufacturing using aluminium, titanium, steel, brass, copper and engineering plastics, subject to approved process capability.',
        'Prototype, low-volume, high-mix and production manufacturing.',
      ],
      anchor: '#precision-machining',
    },
    {
      number: '02',
      title: 'Aerospace Tooling, Jigs & Fixtures',
      icon: 'tooling',
      bullets: [
        'Assembly jigs and fixtures.',
        'Drilling, milling and machining fixtures.',
        'Checking fixtures and inspection aids.',
        'Press-forming and forming tools.',
        'Rubber-forming, hydroform and stretch-forming tools.',
        'Sub-assembly jigs and dedicated production tooling.',
      ],
      anchor: '#tooling',
    },
    {
      number: '03',
      title: 'Quality Assurance & Metrology',
      icon: 'quality',
      bullets: [
        'Dimensional inspection and measurement.',
        'Coordinate Measuring Machine (CMM) inspection, where available.',
        'Optical and vision measurement, where available.',
        'Surface-finish and dimensional verification.',
        'First Article Inspection (FAI) support.',
        'Inspection reports, quality documentation and traceability.',
        'Verification against approved drawings, specifications and customer requirements.',
      ],
      anchor: '#quality-metrology',
    },
  ] satisfies Division[],
  additionalSupport: {
    heading: 'Additional Manufacturing Support',
    text: 'Where required, Aero Platina Technologies may coordinate specialised surface-treatment and heat-treatment processes through qualified external process partners, subject to customer approval, supplier qualification and applicable specifications.',
    items: [
      'Anodising and passivation',
      'Chromate conversion coating and Alodine treatment',
      'Electroless nickel plating and other approved plating processes',
      'Cadmium plating, where permitted and specified',
      'Case hardening and precipitation hardening',
    ],
  },
  approach: {
    title: 'Our Approach',
    items: [
      { lead: 'Customer-focused manufacturing support.' },
      { lead: 'Precision-driven production and inspection practices.' },
      { lead: 'Clear technical communication and documentation.' },
      { lead: 'Focus on reliability, repeatability and delivery performance.' },
      { lead: 'Continuous improvement in processes, people and manufacturing capability.' },
    ] satisfies ApproachItem[],
  },
};

export const commitment = {
  headline: 'PRECISION. PERFORMANCE. RELIABILITY.',
  text: 'Aero Platina Technologies aims to be a dependable manufacturing partner for customers who require precision, consistency and accountable execution.',
};

export const industries = {
  intro: [
    'Aero Platina Technologies Private Limited serves strategic and technology-driven industries that demand precision and manufacturing reliability. Our capabilities in CNC machining, precision component manufacturing, assemblies and specialized tooling support demanding applications across aerospace, defence, space, aviation and industrial manufacturing.',
    'With a strong focus on quality and continuous improvement, we manufacture components to customer drawings, specifications and quality requirements for OEMs, government organizations and strategic industry partners.',
  ],
  items: [
    {
      title: 'Aerospace',
      icon: 'aerospace',
<<<<<<< HEAD
      image: '/images/gallery/aero-best%20part%20manufacturing%20(8).jpeg',
      highlight: 'Aircraft structures, precision brackets, fittings, housings, assemblies, jigs and fixtures made to demanding drawings and tolerances.',
=======
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
      text: 'Supporting aircraft and aerostructure applications through the manufacture of precision-machined components, structural parts, brackets, fittings, housings, mechanical assemblies, tooling and production fixtures. Our focus is on meeting defined drawing, material, tolerance and inspection requirements for demanding aerospace supply chains.',
    },
    {
      title: 'Defence',
      icon: 'defence',
<<<<<<< HEAD
      image: '/images/gallery/aero-best%20part%20manufacturing%20(6).jpeg',
      highlight: 'Complex platform components, equipment housings, mechanical assemblies, specialist tooling and ground-support parts with controlled quality.',
=======
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
      text: 'Providing manufacturing support for Defence platforms and equipment through complex machined components, mechanical parts, equipment housings, assemblies, specialized tooling and ground-support applications. We recognize the importance of dependable performance, controlled processes and consistent product quality in Defence-related manufacturing.',
    },
    {
      title: 'Space and Satellite',
      icon: 'space',
<<<<<<< HEAD
      image: '/images/gallery/aero-best%20part%20manufacturing%20(7).jpeg',
      highlight: 'Structural parts, payload housings, interfaces and fixtures for space programmes where precision and traceability matter.',
=======
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
      text: 'Supporting space and satellite engineering with precision mechanical components, structural elements, payload-related housings, brackets, interfaces, fixtures and other application-specific parts. We aim to contribute manufacturing capability to programmes where accuracy, traceability and careful process execution are critical.',
    },
    {
      title: 'Aviation and Aircraft Systems',
      icon: 'aviation',
<<<<<<< HEAD
      image: '/images/gallery/aero-best%20part%20manufacturing%20(4).jpeg',
      highlight: 'Precision aircraft-system parts, assemblies, maintenance tooling and support equipment built to customer specifications.',
=======
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
      text: 'Manufacturing components and support equipment for aircraft systems, maintenance and aviation operations. This may include precision parts, mechanical assemblies, service and maintenance tooling, fixtures and specialized equipment developed to customer specifications.',
    },
    {
      title: 'Industrial Engineering and Capital Equipment',
      icon: 'industrial',
<<<<<<< HEAD
      image: '/images/gallery/aero-best%20part%20manufacturing%20(2).jpeg',
      alternateImage: '/images/gallery/aero-best%20part%20manufacturing%20(3).jpeg',
      highlight: 'Custom machine parts, housings, shafts, plates, jigs and sub-assemblies for engineered equipment and repeat production.',
=======
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
      text: 'Serving industrial OEMs and equipment manufacturers with custom-machined components, machine parts, precision housings, shafts, plates, tooling, jigs, fixtures and mechanical sub-assemblies. We support both repeat production and application-specific requirements where fit, function and manufacturing consistency matter.',
    },
    {
      title: 'Research, Development and Advanced Engineering',
      icon: 'research',
<<<<<<< HEAD
      image: '/images/gallery/aero-best%20part%20manufacturing%20(5).jpeg',
      highlight: 'Prototype components, proof-of-concept hardware and one-off fixtures developed from customer drawings and specifications.',
=======
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
      text: 'Manufacturing prototype components, proof-of-concept hardware and specialized fixtures to customer-provided drawings and specifications.',
    },
  ] satisfies IndustryItem[],
  approach: {
    title: 'Our Manufacturing Approach',
    items: [
      { lead: 'Manufacturing-led execution', description: 'Reviewing drawings, specifications, materials, tolerances and end-use requirements before production.' },
      { lead: 'Precision and process control', description: 'Applying appropriate machining methods, setups and process checks to support dimensional consistency and repeatability.' },
      { lead: 'Quality-focused delivery', description: 'Emphasising inspection, documentation and compliance with customer-defined quality requirements.' },
      { lead: 'Collaborative manufacturing', description: 'Working with customers to meet prototyping and production requirements.' },
      { lead: 'Continuous capability development', description: 'Progressively strengthening people, processes and manufacturing technology to address increasingly complex requirements.' },
    ] satisfies ApproachItem[],
  },
};

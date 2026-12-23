export interface DepartmentInfo {
  id: string;
  track: 'Technical' | 'Admin';
  group: string;
  name: string;
  summary: string;
  responsibilities: string[];
  currentFocus?: string;
}

export const technicalDepartments: DepartmentInfo[] = [
  {
    id: 'chassis-body',
    track: 'Technical',
    group: 'Mechanical',
    name: 'Chassis & Body',
    summary: 'Designs the lightweight structural frame and aerodynamic shell of the prototype.',
    responsibilities: [
      'Chassis design and structural analysis',
      'CAD and simulation',
      'Lightweight materials and carbon-fibre fabrication',
      'Aerodynamic optimisation',
    ],
    currentFocus: 'Finalising chassis CAD, simulation and component layout',
  },
  {
    id: 'steering-brakes',
    track: 'Technical',
    group: 'Mechanical',
    name: 'Steering & Brakes',
    summary: 'Ensures safe, predictable handling and compliant dual-circuit braking on track.',
    responsibilities: [
      'Steering geometry',
      'Braking system design',
      'Component selection and safety analysis',
      'System testing and validation',
    ],
    currentFocus: 'CAD design for both systems',
  },
  {
    id: 'motor-control',
    track: 'Technical',
    group: 'Electrical',
    name: 'Motor Control & Circuitry',
    summary: 'Builds the powertrain electronics, motor controller, and vehicle control unit.',
    responsibilities: [
      'Motor and controller selection',
      'Motor control techniques',
      'PCB design and circuit protection',
      'Electrical system integration',
    ],
    currentFocus: 'MCU and VCU design',
  },
  {
    id: 'energy-power',
    track: 'Technical',
    group: 'Electrical',
    name: 'Energy & Power',
    summary: 'Engineers the lithium battery pack, BMS safety interlocks, and charging hardware.',
    responsibilities: [
      'Battery pack design',
      'Battery management system (BMS)',
      'Battery safety and power distribution',
      'Charging system development',
    ],
    currentFocus: 'Battery pack sourcing and design',
  },
  {
    id: 'data-telemetry',
    track: 'Technical',
    group: 'Electrical',
    name: 'Data & Telemetry',
    summary: 'Instruments the car with sensors for real-time monitoring and efficiency tuning.',
    responsibilities: [
      'Sensor integration and data acquisition',
      'Real-time vehicle monitoring',
      'Telemetry systems',
      'Data-driven optimisation',
    ],
    currentFocus: 'Sensor pipeline and live pit-wall telemetry architecture',
  },
  {
    id: 'drivers-strategy',
    track: 'Technical',
    group: 'On track',
    name: 'Drivers & Strategy',
    summary: 'Turns mechanical and electrical efficiency into winning lap profiles on race day.',
    responsibilities: [
      'Energy-efficient driving techniques',
      'Race strategy development',
      'Vehicle performance testing',
      'Driver training',
    ],
    currentFocus: 'Burn-and-coast race pacing and driver cockpit ergonomics',
  },
];

export const adminDepartments: DepartmentInfo[] = [
  {
    id: 'industrial-relations',
    track: 'Admin',
    group: 'Operations',
    name: 'Industrial Relations',
    summary: 'Connects UM-SEM with industry partners, engineers, workshops, and factory visits.',
    responsibilities: [
      'Industry outreach and partner communications',
      'Organising industrial visits and technical talks',
      'Maintaining long-term corporate relationships',
    ],
  },
  {
    id: 'finance-sponsorship',
    track: 'Admin',
    group: 'Operations',
    name: 'Finance & Sponsorship',
    summary: 'Manages team budgets, grant proposals, and cash or in-kind sponsorship packages.',
    responsibilities: [
      'Sponsorship proposals and tier fulfilment',
      'Season budgeting and procurement tracking',
      'Financial transparency and reporting',
    ],
  },
  {
    id: 'multimedia-publicity',
    track: 'Admin',
    group: 'Operations',
    name: 'Multimedia & Publicity',
    summary: 'Tells the team story through photography, video, social media, merch, and events.',
    responsibilities: [
      'Photography, videography and design',
      'Social media and campus outreach',
      'Event publicity and team merchandise',
    ],
  },
  {
    id: 'it-specialist',
    track: 'Admin',
    group: 'Operations',
    name: 'I.T. Specialist',
    summary: 'Builds and maintains UM-SEM digital platforms, website, and interactive showcases.',
    responsibilities: [
      'Official club website engineering',
      'Interactive showcases and club tools',
      'Digital infrastructure and deployment',
    ],
  },
];

export const prototypeSpecs = [
  { label: 'Competition Class', value: 'Prototype', note: 'Ultra-aerodynamic 3-wheel class' },
  { label: 'Energy Category', value: 'Battery-Electric', note: 'Lithium pack + custom BMS' },
  { label: 'Target Competition', value: 'SEM 2027', note: 'United States · Indianapolis, April 2027' },
  { label: 'Body Construction', value: 'Composite Shell', note: 'Carbon fibre / lightweight aero body' },
  { label: 'Control Architecture', value: 'Custom MCU & VCU', note: 'With live pit-wall telemetry' },
  { label: 'Legacy Benchmark', value: '89.1 km/kWh', note: '2012 Team UMech (Hydrogen, 2nd place)' },
];

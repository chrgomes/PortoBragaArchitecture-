// Fictional studio details — replace with real ones.
export const STUDIO = {
  name: 'Porto + Braga Associates',
  address: ['Rua de Miguel Bombarda 214, 2.º', '4050-377 Porto, Portugal'],
  email: 'hello@portobraga.example',
  phone: '+351 22 000 0148',
  phoneHref: '+351220000148',
  hours: 'Monday to Friday, 9:30 – 18:30',
  founded: 2012,
};

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export const TEAM: TeamMember[] = [
  {
    name: 'Inês Porto',
    role: 'Founding Partner, Architect',
    bio: 'Leads residential and cultural work. Previously spent eight years designing libraries and schools in Lisbon.',
  },
  {
    name: 'Rui Braga',
    role: 'Founding Partner, Architect',
    bio: 'Oversees technical design and construction. Has a soft spot for granite detailing and passive-house standards.',
  },
  {
    name: 'Beatriz Almeida',
    role: 'Associate, Interiors',
    bio: 'Shapes interiors, furniture and material palettes, from early sketches to the final walkthrough.',
  },
  {
    name: 'Tomás Ferreira',
    role: 'Project Architect',
    bio: 'Coordinates consultants and site work, and keeps budgets and schedules honest from permit to handover.',
  },
];

export interface Service {
  title: string;
  summary: string;
  includes: string[];
}

export const SERVICES: Service[] = [
  {
    title: 'Architecture',
    summary: 'New buildings, additions and renovations, from first sketch to final inspection.',
    includes: ['Site and feasibility studies', 'Concept and schematic design', 'Permit drawings', 'Construction documents'],
  },
  {
    title: 'Interiors',
    summary: 'Rooms planned around how you actually live and work, with materials chosen to last.',
    includes: ['Space planning', 'Material and finish selection', 'Custom millwork and furniture', 'Lighting design'],
  },
  {
    title: 'Planning & Approvals',
    summary: 'Clear guidance through zoning, variances and heritage review so projects keep moving.',
    includes: ['Zoning analysis', 'Committee of Adjustment applications', 'Heritage permits', 'Community consultation'],
  },
  {
    title: 'Construction Administration',
    summary: 'We stay on site with you and the builder until the last detail is right.',
    includes: ['Tendering and contractor selection', 'Site reviews', 'Change orders and payment certificates', 'Deficiency lists and handover'],
  },
];

export const PROCESS = [
  { step: '01', title: 'Listen', text: 'We visit the site, learn how you live or work, and agree on goals, budget and timeline.' },
  { step: '02', title: 'Explore', text: 'Sketches, models and options — we test ideas quickly before committing to one direction.' },
  { step: '03', title: 'Refine', text: 'The chosen design is developed in detail, coordinated with engineers and priced early.' },
  { step: '04', title: 'Build', text: 'We guide permits, tendering and construction, visiting site regularly until handover.' },
];

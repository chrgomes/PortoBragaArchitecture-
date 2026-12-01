export type ProjectCategory = 'Residential' | 'Cultural' | 'Workplace' | 'Hospitality';
export type BuildingForm = 'gable' | 'tower' | 'courtyard' | 'pavilion' | 'terrace';

export interface Project {
  slug: string;
  title: string;
  location: string;
  year: number;
  category: ProjectCategory;
  status: 'Completed' | 'In progress';
  area: string;
  summary: string;
  description: string[];
  materials: string[];
  /** Placeholder drawing colours (top, bottom) — used when no image is set. */
  tone: [string, string];
  /** Placeholder drawing silhouette — used when no image is set. */
  form: BuildingForm;
  /** Path to a real photo, e.g. 'images/casa-do-douro.jpg' in /public. */
  image?: string;
  featured?: boolean;
}

export const CATEGORIES: ProjectCategory[] = ['Residential', 'Cultural', 'Workplace', 'Hospitality'];

// Fictional projects — replace with real content.
export const PROJECTS: Project[] = [
  {
    slug: 'casa-do-douro',
    title: 'Casa do Douro',
    location: 'Douro Valley, Portugal',
    year: 2025,
    category: 'Residential',
    status: 'Completed',
    area: '310 m²',
    summary: 'A family house set into a terraced vineyard, its long gabled roof following the line of the old schist walls.',
    description: [
      'The clients wanted a house that would sit quietly among the vines and stay cool through Douro summers. We stretched a single gabled roof across three volumes — sleeping, living and a shaded veranda — so the building reads as one calm line from the river below.',
      'Walls are built from schist recovered on site, laid in the same way as the surrounding terraces. Deep openings and shutters keep out the midday sun, while thick walls hold the cool of the night through the day.',
    ],
    materials: ['Local schist', 'Oak', 'Lime render', 'Clay roof tiles'],
    tone: ['#d9cbb4', '#8f7a5c'],
    form: 'gable',
    featured: true,
  },
  {
    slug: 'biblioteca-de-matosinhos',
    title: 'Matosinhos Reading Room',
    location: 'Matosinhos, Portugal',
    year: 2024,
    category: 'Cultural',
    status: 'Completed',
    area: '540 m²',
    summary: 'A small public library pavilion with a floating roof and a fully glazed reading hall facing the Atlantic.',
    description: [
      'Commissioned as a neighbourhood branch library, the Reading Room is organised beneath one thin concrete roof plate carried on slender columns. The reading hall is enclosed only in glass, making the act of reading visible from the seafront promenade.',
      'A cork-lined core holds the stacks, washrooms and staff areas, freeing the perimeter for long tables and window seats. Deep overhangs and a north-facing skylight keep glare off the pages.',
    ],
    materials: ['White concrete', 'Expanded cork', 'Low-iron glass', 'Granite paving'],
    tone: ['#dbd8d0', '#a3a39a'],
    form: 'pavilion',
    featured: true,
  },
  {
    slug: 'oficinas-do-bonfim',
    title: 'Bonfim Workshops',
    location: 'Bonfim, Porto',
    year: 2026,
    category: 'Workplace',
    status: 'In progress',
    area: '1,850 m²',
    summary: 'Two former textile warehouses joined around a planted courtyard for makers and small design studios.',
    description: [
      'A disused textile yard in eastern Porto is being reshaped into twenty affordable studios. Two buildings of different heights frame a shared courtyard, with a glazed bridge linking their upper floors.',
      'Granite and brick from the original warehouses are reused in the new walls. Every studio opens directly to the courtyard, so work can spill outside for most of the year.',
    ],
    materials: ['Reclaimed granite', 'Solid brick', 'Cross-laminated timber', 'Galvanised steel'],
    tone: ['#dcc3ad', '#a5694a'],
    form: 'courtyard',
    featured: true,
  },
  {
    slug: 'terracos-da-foz',
    title: 'Foz Terraces',
    location: 'Foz do Douro, Porto',
    year: 2023,
    category: 'Residential',
    status: 'Completed',
    area: '2,400 m²',
    summary: 'Eighteen stepped apartments, each with its own planted terrace looking out to where the Douro meets the sea.',
    description: [
      'The building steps down toward the river mouth so every home gets a terrace and a clear view. Planted edges soften the stepped profile and collect rainwater for irrigation.',
      'Apartments run front to back with windows on both sides, giving cross ventilation from the Atlantic breeze and light from morning to evening in every main room.',
    ],
    materials: ['White render', 'Granite base', 'Azulejo tile', 'Green roof'],
    tone: ['#e2dccf', '#b3a68c'],
    form: 'terrace',
  },
  {
    slug: 'hotel-ribeira',
    title: 'Ribeira Townhouse Hotel',
    location: 'Ribeira, Porto',
    year: 2022,
    category: 'Hospitality',
    status: 'Completed',
    area: '1,120 m²',
    summary: 'A narrow seven-storey boutique hotel in a restored townhouse, with a café opening onto the riverfront.',
    description: [
      'Working inside a historic townhouse barely six metres wide, we kept the tiled street façade and rebuilt the interior around a new timber stair. Each floor holds one or two guest rooms with views over the Douro.',
      'At street level, the café and reception share one room with a long communal table, keeping the ground floor lively from breakfast through late evening.',
    ],
    materials: ['Restored azulejos', 'Chestnut', 'Granite', 'Lime plaster'],
    tone: ['#cfd3d6', '#6f7880'],
    form: 'tower',
  },
  {
    slug: 'abrigo-do-geres',
    title: 'Gerês Mountain Shelter',
    location: 'Peneda-Gerês, Portugal',
    year: 2021,
    category: 'Residential',
    status: 'Completed',
    area: '86 m²',
    summary: 'A compact off-grid retreat on a granite hillside, built from prefabricated timber panels in nine days.',
    description: [
      'The site could only be reached by a narrow mountain track, so the shelter was designed as a kit of timber panels light enough to carry in by hand. It rests on steel piles, touching the granite in just six places.',
      'Solar panels and a rainwater system make the shelter fully self-sufficient for most of the year.',
    ],
    materials: ['Pine panels', 'Corrugated steel', 'Steel piles', 'Cork insulation'],
    tone: ['#c9d1c6', '#73836f'],
    form: 'gable',
  },
];

/**
 * All editable site content lives here.
 *
 * Items marked "CONFIRM" were not found on the current kaleidoarchitects.com
 * and must be checked with the studio before launch. Anything left empty ('')
 * is hidden on the site rather than shown as a broken link.
 */

export const site = {
  name: 'Kaleido Architects',
  tagline: 'Specializing in Modern Residential and Creative Commercial Design',
  phone: '0483 271 4853',
  phoneHref: 'tel:+914832714853',
  email: 'designs@kaleidoarchitects.com',
  // CONFIRM: full street address was not published on the current site.
  address: 'Malappuram, Kerala, India',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kaleido+Architects+Malappuram',
  // CONFIRM: WhatsApp number (international format, digits only, e.g. '919876543210').
  // The floating WhatsApp button and WhatsApp links appear once this is filled.
  whatsapp: '',
  whatsappMessage: "Hello Kaleido Architects, I'd like to discuss a project.",
  socials: {
    facebook: 'https://www.facebook.com/designkaleidoarchitects/',
    // CONFIRM: add profile URLs when available; empty ones are not shown.
    instagram: '',
    pinterest: '',
    linkedin: '',
  },
  // Production: leave as is when hosting public/api/enquiry.php on PHP hosting.
  // Or set VITE_ENQUIRY_ENDPOINT in .env to a form service URL (Formspree, Web3Forms...).
  enquiryEndpoint: import.meta.env.VITE_ENQUIRY_ENDPOINT || `${import.meta.env.BASE_URL}api/enquiry.php`,
};

export const nav = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

// CONFIRM: these figures come from the redesign brief, not the current site.
// Replace with the studio's verified numbers before going live.
export const stats = [
  { value: 25, suffix: '+', label: 'Years of experience in architecture & design' },
  { value: 500, suffix: '+', label: 'Projects successfully completed' },
  { value: 98, suffix: '%', label: 'Client satisfaction rate' },
  { value: 15, suffix: '+', label: 'Countries with completed projects' },
];

export const services = [
  {
    no: '01',
    title: 'Architecture Design',
    image: 'proj1-6',
    alt: 'Single-storey residence with a lit verandah at dusk, designed by Kaleido Architects',
    summary: 'From first sketches to structural detailing, we shape homes and buildings that belong to their site.',
    points: ['Architectural planning & concept development', 'Modern building design & structural aesthetics', 'Residential and commercial architecture'],
  },
  {
    no: '02',
    title: 'Interior Design',
    image: 'rajesh-4',
    alt: 'Double-height interior with timber bridge, jali screens and a Kerala mural',
    summary: 'Complete interiors where space planning, materials and light are resolved as one.',
    points: ['Complete interior design solutions', 'Space planning & furniture selection', 'Material, lighting & colour consultation'],
  },
  {
    no: '03',
    title: 'Landscape & Urban Planning',
    image: 'rafeek-1',
    alt: 'Stone-paved forecourt and landscaped garden leading to a pergola-covered sit-out',
    summary: 'Outdoor rooms, courtyards and site plans that connect architecture with its surroundings.',
    points: ['Landscape & outdoor space planning', 'Sustainable development concepts', 'Thoughtful spatial arrangements'],
  },
  {
    no: '04',
    title: 'Project Management',
    image: 'munnas-5',
    alt: 'Completed courtyard house with perforated pergola roof and garden',
    summary: 'One accountable team from drawings to handover, on schedule and on budget.',
    points: ['End-to-end project coordination', 'Quality control & execution', 'Timeline & budget management'],
  },
];

/** Projects published on kaleidoarchitects.com/projects. */
export const projects = [
  {
    slug: 'residence-mr-mahamood',
    title: 'Residence for Mr Mahamood',
    category: 'Residential',
    year: '2018',
    images: ['proj1-1', 'proj1-6', 'p4-4', 'p4-5', 'proj1-2', 'p4-3', 'p4-1', 'p4-2'],
    alt: 'Tropical modern residence among coconut palms at dusk',
  },
  {
    slug: 'residence-mr-rajesh',
    title: 'Residence for Mr Rajesh',
    category: 'Residential',
    images: ['rajesh-4', 'proj2-4', 'rajesh-5', 'rajesh-7', 'rajesh-6', 'rajesh-8', 'rajesh-3', 'proj2-9', 'rajesh-1'],
    alt: 'Interior bridge with timber flooring, jali panels and a traditional mural',
  },
  {
    slug: 'residence-mr-rafeek',
    title: 'Residence for Mr Rafeek',
    category: 'Residential',
    images: ['proj1-4', 'proj1-5', 'rafeek-1', 'rafeek-10', 'rafeek-6', 'rafeek-3', 'rafeek-4', 'rafeek-7', 'rafeek-5'],
    alt: 'Low-slung residence with deep green roof framed by coconut palms',
  },
  {
    slug: 'dental-care-kondotty',
    title: 'Dental Care at Kondotty',
    category: 'Commercial',
    location: 'Kondotty, Malappuram',
    year: '2017',
    images: ['proj2-6', 'proj2-7', 'proj2-8'],
    alt: 'Monochrome dental clinic reception with glass partitions',
  },
  {
    slug: 'residence-dr-monudheen',
    title: 'Residence for Dr Monudheen',
    category: 'Residential',
    images: ['proj2-1', 'proj2-10', 'monudheen-1', 'monudheen-3', 'monudheen-2'],
    alt: 'Contemporary residence with a wide portico glowing at twilight',
  },
  {
    slug: 'residence-mr-munnas',
    title: 'Residence for Mr Munnas',
    category: 'Residential',
    images: ['munnas-3', 'munnas-5', 'munnas-4', 'munnas-7', 'munnas-6', 'munnas-1', 'munnas-2'],
    alt: 'Two-storey home with sloped roofs and a gravel forecourt',
  },
  {
    slug: 'residence-mr-ubaidulla',
    title: 'Residence for Mr Ubaidulla',
    category: 'Residential',
    images: ['ubaidulla-1', 'ubaidulla-4', 'ubaidulla-2', 'ubaidulla-6', 'ubaidulla-5', 'ubaidulla-3'],
    alt: 'Contemporary Kerala house with layered gables after rain',
  },
  {
    slug: 'residence-dr-usman',
    title: 'Residence for Dr Usman',
    category: 'Residential',
    images: ['us-8', 'us-5', 'us-3', 'us-2', 'us-7', 'us-6', 'us-4', 'us-1'],
    alt: 'Flat-roofed modern house with cantilevered car porch',
  },
  {
    slug: 'residence-mr-sakeer',
    title: 'Residence for Mr Sakeer',
    category: 'Residential',
    images: ['sakeer-6', 'sakeer-5', 'sakeer-1', 'sakeer-2', 'sakeer-3', 'sakeer-4'],
    alt: 'Modern home with slate-grey cladding and landscaped entrance',
  },
  {
    slug: 'residence-mr-vinod',
    title: 'Residence for Mr Vinod',
    category: 'Residential',
    images: ['vinod-4', 'vinod-1', 'vinod-2', 'vinod-5', 'vinod-6', 'vinod-3'],
    alt: 'Compact modern house with palm-lined driveway',
  },
];

/** Pinned horizontal "closer look" gallery: one standout space per project. */
export const showcase = [
  { image: 'ubaidulla-4', project: 'Residence for Mr Ubaidulla', space: 'Courtyard pool', alt: 'Open courtyard with blue-tiled pool, stepping stones and lawn' },
  { image: 'rajesh-7', project: 'Residence for Mr Rajesh', space: 'Mural stair hall', alt: 'Hallway with carved mural wall and floating timber staircase' },
  { image: 'p4-5', project: 'Residence for Mr Mahamood', space: 'Heritage hall', alt: 'Long hall with patterned tile floor, timber ceiling and carved furniture' },
  { image: 'us-5', project: 'Residence for Dr Usman', space: 'Entrance court', alt: 'Modern house with cantilevered porch around a paved court' },
  { image: 'rafeek-6', project: 'Residence for Mr Rafeek', space: 'Master bedroom', alt: 'Bedroom with a carved four-poster bed and draped canopy' },
  { image: 'munnas-7', project: 'Residence for Mr Munnas', space: 'Jali courtyard', alt: 'Indoor courtyard framed by laser-cut jali screens' },
  { image: 'rajesh-5', project: 'Residence for Mr Rajesh', space: 'Open staircase', alt: 'Steel and timber staircase rising over an indoor lawn' },
  { image: 'vinod-3', project: 'Residence for Mr Vinod', space: 'Lit stair', alt: 'Timber staircase with concealed step lighting' },
];

/** Two rows for the scroll-velocity photo marquee. */
export const marquee = [
  ['proj1-5', 'ubaidulla-2', 'p4-1', 'us-3', 'rafeek-10', 'munnas-4', 'sakeer-5', 'proj2-8', 'monudheen-3'],
  ['rajesh-6', 'us-7', 'vinod-2', 'p4-3', 'ubaidulla-6', 'sakeer-2', 'rafeek-4', 'munnas-6', 'us-2'],
];

export const process = [
  {
    no: '01',
    title: 'Discovery & Consultation',
    text: "We listen first: your requirements, lifestyle, site and budget shape everything that follows.",
    image: 'munnas-4',
    alt: 'Verandah opening onto a garden under a perforated pergola',
  },
  {
    no: '02',
    title: 'Concept & Planning',
    text: 'Creative concepts, mood boards, layouts and design directions you can see, feel and refine.',
    image: 'rajesh-8',
    alt: 'Double-height space with timber jali panels and an open stair',
  },
  {
    no: '03',
    title: 'Design Development',
    text: 'Materials, finishes, technical drawings and detailed specifications, resolved down to the joinery.',
    image: 'ubaidulla-6',
    alt: 'Living room with floating concrete stair and blue accent cushions',
  },
  {
    no: '04',
    title: 'Execution & Handover',
    text: 'We coordinate the build, hold the quality line on site and hand over a finished space.',
    image: 'sakeer-5',
    alt: 'Finished home with landscaped lawn and slate paving',
  },
];

/**
 * Genuine press coverage listed on the current site's Media page.
 */
export const press = [
  {
    outlet: 'Architects & Interiors India',
    feature: 'iGEN 2019 — 10th Anniversary edition',
    text: 'Selected among the 50 young designers featured in the iGEN programme.',
    image: '3',
    alt: 'Magazine spread featuring Kaleido Architects in the iGEN 2019 issue',
  },
  {
    outlet: 'Mathrubhumi News',
    feature: 'Master Craft — Episode 99',
    text: 'Kaleido’s work featured on the architecture and design programme Master Craft.',
  },
];

/**
 * Add only genuine client testimonials, with the client's permission.
 * The testimonials section stays hidden while this list is empty.
 * Shape: { quote: '...', name: 'Client name', project: 'Residence, Malappuram', rating: 5, photo: '' }
 */
export const testimonials = [];

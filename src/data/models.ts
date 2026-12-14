export type ModelCategory =
  | 'All'
  | 'V12 Flagship'
  | 'V10 / V8'
  | 'Super SUV'
  | 'Few-Off'
  | 'Classic'

export type Model3DKey = 'aventador' | 'urus' | 'huracan' | 'gallardo'

export interface LamborghiniModel {
  id: string
  name: string
  subtitle: string
  category: Exclude<ModelCategory, 'All'>
  year: string
  image: string
  model3dKey: Model3DKey
  engine: string
  drivetrain: string
  powerCv: number
  zeroToHundred: number
  topSpeed: number
  redline: number
  weightKg: number
  priceEstimate: string
  defaultPaintId: string
  tagline: string
  description: string
  tags: string[]
}

export const MODEL_CATEGORIES: ModelCategory[] = [
  'All',
  'V12 Flagship',
  'V10 / V8',
  'Super SUV',
  'Few-Off',
  'Classic',
]

export const LAMBORGHINI_MODELS: LamborghiniModel[] = [
  {
    id: 'revuelto',
    name: 'Revuelto',
    subtitle: 'FIRST V12 HYBRID SUPER SPORTS CAR',
    category: 'V12 Flagship',
    year: '2024–PRESENT',
    image: '/images/models/revuelto.jpg',
    model3dKey: 'aventador',
    engine: '6.5L NA V12 + 3 E-Motors',
    drivetrain: 'E-4WD • 8-Speed DCT',
    powerCv: 1015,
    zeroToHundred: 2.5,
    topSpeed: 350,
    redline: 9500,
    weightKg: 1772,
    priceEstimate: 'From $608,358',
    defaultPaintId: 'verde-mantis',
    tagline: 'FROM NOW ON',
    description:
      'The new benchmark in performance, on-board technology, and driving pleasure—pairing an all-new 6.5L naturally aspirated V12 with three axial-flux electric motors.',
    tags: ['v12', 'hybrid', 'hpev', 'flagship', 'scissor doors', 'modern', '2024', '2025', '2026'],
  },
  {
    id: 'aventador-svj',
    name: 'Aventador SVJ',
    subtitle: 'SUPER VELOCE JOTA V12',
    category: 'V12 Flagship',
    year: '2018–2022',
    image: '/images/models/aventador-svj.jpg',
    model3dKey: 'aventador',
    engine: '6.5L NA V12',
    drivetrain: 'AWD • 7-Speed ISR',
    powerCv: 770,
    zeroToHundred: 2.8,
    topSpeed: 350,
    redline: 8500,
    weightKg: 1525,
    priceEstimate: 'Collector • $680,000+',
    defaultPaintId: 'verde-mantis',
    tagline: 'REAL EMOTIONS SHAPE THE FUTURE',
    description:
      'Equipped with patented Aerodinamica Lamborghini Attiva (ALA 2.0) active aero, the Aventador SVJ conquered the Nürburgring Nordschleife with raw V12 ferocity.',
    tags: ['v12', 'svj', 'track', 'ala', 'flagship', 'scissor doors', 'naturally aspirated'],
  },
  {
    id: 'temerario',
    name: 'Temerario',
    subtitle: 'TWIN-TURBO V8 HYBRID HPEV',
    category: 'V10 / V8',
    year: '2025–PRESENT',
    image: '/images/models/temerario.jpg',
    model3dKey: 'huracan',
    engine: '4.0L Twin-Turbo V8 + 3 E-Motors',
    drivetrain: 'AWD • 8-Speed DCT',
    powerCv: 920,
    zeroToHundred: 2.7,
    topSpeed: 343,
    redline: 10000,
    weightKg: 1690,
    priceEstimate: 'From $357,000',
    defaultPaintId: 'arancio-borealis',
    tagline: 'YOU CAN’T HIDE WHO YOU ARE',
    description:
      'The successor to the Huracán introduces a flat-plane crank twin-turbo V8 screaming to a 10,000 RPM redline—the only production supercar engine in its class to reach it.',
    tags: ['v8', 'hybrid', 'twin-turbo', '10000 rpm', 'hpev', '2025', '2026'],
  },
  {
    id: 'huracan-sto',
    name: 'Huracán STO',
    subtitle: 'SUPER TROFEO OMOLOGATA V10',
    category: 'V10 / V8',
    year: '2020–2024',
    image: '/images/models/huracan-sto.jpg',
    model3dKey: 'huracan',
    engine: '5.2L NA V10',
    drivetrain: 'RWD • 7-Speed LDF',
    powerCv: 640,
    zeroToHundred: 3.0,
    topSpeed: 310,
    redline: 8500,
    weightKg: 1339,
    priceEstimate: 'From $344,000',
    defaultPaintId: 'giallo-orion',
    tagline: 'BASED ON A TRUE STORY',
    description:
      'A road-homologated super sports car inspired by Squadra Corse race heritage, featuring a one-piece carbon Cofango clamshell and razor-sharp rear-wheel-drive balance.',
    tags: ['v10', 'sto', 'track', 'rwd', 'naturally aspirated', 'tecnica', 'performante'],
  },
  {
    id: 'urus',
    name: 'Urus SE / Performante',
    subtitle: 'THE WORLD’S FIRST SUPER SUV',
    category: 'Super SUV',
    year: '2023–PRESENT',
    image: '/images/models/urus.jpg',
    model3dKey: 'urus',
    engine: '4.0L Twin-Turbo V8 Hybrid',
    drivetrain: 'AWD • 8-Speed Auto',
    powerCv: 800,
    zeroToHundred: 3.4,
    topSpeed: 312,
    redline: 6800,
    weightKg: 2150,
    priceEstimate: 'From $258,000',
    defaultPaintId: 'giallo-orion',
    tagline: 'DARE TO LIVE MORE',
    description:
      'Combining super sports car soul with everyday versatility, the Urus delivers thunderous twin-turbo V8 acceleration, active torque vectoring, and commanding carbon styling.',
    tags: ['suv', 'super suv', 'v8', 'hybrid', 'family', '4-door', 'performante', 'se'],
  },
  {
    id: 'countach-lpi',
    name: 'Countach LPI 800-4',
    subtitle: 'LIMITED-SERIES HYBRID V12 HOMAGE',
    category: 'Few-Off',
    year: '2022',
    image: '/images/models/countach-lpi.jpg',
    model3dKey: 'aventador',
    engine: '6.5L NA V12 + Supercapacitor',
    drivetrain: 'AWD • 7-Speed ISR',
    powerCv: 814,
    zeroToHundred: 2.8,
    topSpeed: 355,
    redline: 8500,
    weightKg: 1595,
    priceEstimate: 'Limited 112 Units • $2.6M+',
    defaultPaintId: 'bianco-monocerus',
    tagline: 'FUTURE IS OUR LEGACY',
    description:
      'Limited to just 112 units worldwide, the Countach LPI 800-4 reimagines Marcello Gandini’s legendary wedge silhouette with 21st-century carbon aerodynamics and hybrid V12 power.',
    tags: ['v12', 'hybrid', 'few-off', 'limited', 'countach', 'collector', 'scissor doors'],
  },
  {
    id: 'sian',
    name: 'Sián FKP 37',
    subtitle: 'SUPERCAPACITOR HYBRID V12',
    category: 'Few-Off',
    year: '2020',
    image: '/images/models/sian.jpg',
    model3dKey: 'aventador',
    engine: '6.5L NA V12 + 48V Supercapacitor',
    drivetrain: 'AWD • 7-Speed ISR',
    powerCv: 819,
    zeroToHundred: 2.8,
    topSpeed: 350,
    redline: 8500,
    weightKg: 1595,
    priceEstimate: 'Limited 63 Units • $3.6M+',
    defaultPaintId: 'verde-mantis',
    tagline: 'AHEAD OF ITS TIME',
    description:
      'Lamborghini’s first electrified production supercar—only 63 coupes built—featuring aerospace supercapacitor storage and active temperature-reactive cooling vanes.',
    tags: ['v12', 'few-off', 'supercapacitor', 'hybrid', 'limited', 'collector'],
  },
  {
    id: 'veneno',
    name: 'Veneno',
    subtitle: '50TH ANNIVERSARY HYPERCAR',
    category: 'Few-Off',
    year: '2013',
    image: '/images/models/veneno.jpg',
    model3dKey: 'aventador',
    engine: '6.5L NA V12',
    drivetrain: 'AWD • 7-Speed ISR',
    powerCv: 750,
    zeroToHundred: 2.8,
    topSpeed: 355,
    redline: 8400,
    weightKg: 1450,
    priceEstimate: 'Ultra-Rare • $8.5M+',
    defaultPaintId: 'nero-aldebaran',
    tagline: 'PROTOTYPE AERODYNAMICS FOR THE ROAD',
    description:
      'Built to celebrate Automobili Lamborghini’s 50th anniversary, the Veneno is an extreme LMP-inspired carbon-fiber missile with razor-sharp finned aerodynamics.',
    tags: ['v12', 'few-off', 'hypercar', 'rare', 'collector', 'track', 'scissor doors'],
  },
  {
    id: 'murcielago',
    name: 'Murciélago LP 670-4 SV',
    subtitle: 'SUPERVELOCE V12 ICON',
    category: 'Classic',
    year: '2001–2010',
    image: '/images/models/murcielago.jpg',
    model3dKey: 'aventador',
    engine: '6.5L Bizzarrini V12',
    drivetrain: 'AWD • 6-Speed E-Gear / Manual',
    powerCv: 670,
    zeroToHundred: 3.2,
    topSpeed: 342,
    redline: 8000,
    weightKg: 1565,
    priceEstimate: 'Collector • $950,000+',
    defaultPaintId: 'arancio-borealis',
    tagline: 'THE LAST BIZZARRINI V12',
    description:
      'The final flagship powered by the legendary Bizzarrini-derived V12 block, featuring active bat-wing side intakes, scissor doors, and an unforgettable howling exhaust note.',
    tags: ['v12', 'classic', 'sv', 'bizzarrini', 'scissor doors', 'manual', '2000s'],
  },
  {
    id: 'gallardo',
    name: 'Gallardo LP 560-4',
    subtitle: 'THE V10 GAME CHANGER',
    category: 'Classic',
    year: '2003–2013',
    image: '/images/models/gallardo.jpg',
    model3dKey: 'gallardo',
    engine: '5.2L NA V10',
    drivetrain: 'AWD • 6-Speed Manual / E-Gear',
    powerCv: 560,
    zeroToHundred: 3.7,
    topSpeed: 325,
    redline: 8000,
    weightKg: 1410,
    priceEstimate: 'Collector • $165,000+',
    defaultPaintId: 'giallo-orion',
    tagline: 'PURE V10 PRECISION',
    description:
      'The model that transformed Lamborghini into a global powerhouse—loved for its clean geometric lines, gated manual gearbox option, and high-revving V10 symphony.',
    tags: ['v10', 'classic', 'manual', 'superleggera', '2000s', 'baby lambo'],
  },
  {
    id: 'diablo',
    name: 'Diablo VT 6.0',
    subtitle: '90S ANALOG V12 SUPERCAR',
    category: 'Classic',
    year: '1990–2001',
    image: '/images/models/diablo.jpg',
    model3dKey: 'gallardo',
    engine: '6.0L NA V12',
    drivetrain: 'AWD • 5-Speed Gated Manual',
    powerCv: 550,
    zeroToHundred: 3.9,
    topSpeed: 330,
    redline: 7500,
    weightKg: 1625,
    priceEstimate: 'Collector • $420,000+',
    defaultPaintId: 'arancio-borealis',
    tagline: 'UNTAMED 1990S VELOCITY',
    description:
      'The first Lamborghini to shatter the 200 mph barrier—an uncompromising wide-hipped 1990s poster legend with a gated 5-speed manual and roaring mid-mounted V12.',
    tags: ['v12', 'classic', '90s', 'manual', 'scissor doors', 'vintage', 'retro'],
  },
  {
    id: 'miura',
    name: 'Miura P400 SV',
    subtitle: 'THE ORIGINAL SUPERCAR',
    category: 'Classic',
    year: '1966–1973',
    image: '/images/models/miura.jpg',
    model3dKey: 'gallardo',
    engine: '3.9L Transverse V12',
    drivetrain: 'RWD • 5-Speed Manual',
    powerCv: 385,
    zeroToHundred: 5.8,
    topSpeed: 290,
    redline: 7850,
    weightKg: 1298,
    priceEstimate: 'Museum • $3.5M+',
    defaultPaintId: 'giallo-orion',
    tagline: 'WHERE THE SUPERCAR BEGAN',
    description:
      'Widely celebrated as the world’s first mid-engine supercar, sculpted by Bertone’s Marcello Gandini with timeless curves and a transverse-mounted 3.9L V12.',
    tags: ['v12', 'classic', 'vintage', '1960s', '1970s', 'heritage', 'legend', 'bertone'],
  },
]

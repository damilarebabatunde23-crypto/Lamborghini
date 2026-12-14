export interface PaintOption {
  id: string
  name: string
  code: string
  hex: string
  accentHex: string
  metalness: number
  roughness: number
  clearcoat: number
  finish: string
}

export type CameraPresetId =
  | 'exterior'
  | 'side'
  | 'rear'
  | 'cockpit'
  | 'specs'
  | 'aero-vents'
  | 'carbon-monocoque'
  | 'scissor-doors'

export interface CameraPreset {
  id: CameraPresetId
  label: string
  shortLabel: string
  position: [number, number, number]
  target: [number, number, number]
  fov?: number
  inDock?: boolean
}

export const PAINT_OPTIONS: PaintOption[] = [
  {
    id: 'verde-mantis',
    name: 'Verde Mantis',
    code: 'AD PERSONAM • L0E2',
    hex: '#39FF14',
    accentHex: '#39FF14',
    metalness: 0.72,
    roughness: 0.2,
    clearcoat: 1.0,
    finish: 'Pearl Metallic',
  },
  {
    id: 'giallo-orion',
    name: 'Giallo Orion',
    code: 'AD PERSONAM • L0Y1',
    hex: '#FFD700',
    accentHex: '#FFD700',
    metalness: 0.76,
    roughness: 0.19,
    clearcoat: 1.0,
    finish: 'Tri-Layer Pearl',
  },
  {
    id: 'nero-aldebaran',
    name: 'Nero Aldebaran',
    code: 'SERIE SPECIALE • L0N0',
    hex: '#121418',
    accentHex: '#39FF14',
    metalness: 0.85,
    roughness: 0.16,
    clearcoat: 1.0,
    finish: 'Deep Gloss Obsidian',
  },
  {
    id: 'arancio-borealis',
    name: 'Arancio Borealis',
    code: 'AD PERSONAM • L0A4',
    hex: '#FF5500',
    accentHex: '#FF6A00',
    metalness: 0.78,
    roughness: 0.2,
    clearcoat: 1.0,
    finish: 'Metallic Pearl',
  },
  {
    id: 'bianco-monocerus',
    name: 'Bianco Monocerus',
    code: 'ATELIER • L0B9',
    hex: '#EAECEF',
    accentHex: '#FFD700',
    metalness: 0.45,
    roughness: 0.18,
    clearcoat: 1.0,
    finish: 'Solid Ceramic Gloss',
  },
]

export const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  exterior: {
    id: 'exterior',
    label: 'Exterior',
    shortLabel: 'EXTERIOR',
    position: [4.65, 1.55, 4.95],
    target: [0, 0.52, 0.1],
    inDock: true,
  },
  side: {
    id: 'side',
    label: 'Side Profile',
    shortLabel: 'SIDE PROFILE',
    position: [6.4, 1.15, 0.05],
    target: [0, 0.52, 0],
    inDock: true,
  },
  rear: {
    id: 'rear',
    label: 'Rear Diffuser',
    shortLabel: 'REAR DIFFUSER',
    position: [-3.2, 1.25, -4.9],
    target: [0, 0.58, -1.6],
    inDock: true,
  },
  cockpit: {
    id: 'cockpit',
    label: 'Cockpit View',
    shortLabel: 'COCKPIT VIEW',
    position: [0.32, 0.96, -0.2],
    target: [0.18, 0.78, 1.2],
    inDock: true,
  },
  specs: {
    id: 'specs',
    label: 'Telemetry Angle',
    shortLabel: 'TELEMETRY',
    position: [-4.8, 2.15, 4.3],
    target: [0, 0.55, 0],
  },
  'aero-vents': {
    id: 'aero-vents',
    label: 'Active Aero Vents',
    shortLabel: 'ACTIVE AERO',
    position: [3.2, 1.45, -3.5],
    target: [0.4, 0.72, -1.2],
  },
  'carbon-monocoque': {
    id: 'carbon-monocoque',
    label: 'Carbon Monocoque',
    shortLabel: 'MONOCOQUE',
    position: [3.8, 0.82, 2.85],
    target: [0.25, 0.42, 0.4],
  },
  'scissor-doors': {
    id: 'scissor-doors',
    label: 'Scissor Doors',
    shortLabel: 'SCISSOR DOORS',
    position: [3.95, 1.5, 2.25],
    target: [0.1, 0.85, 0.25],
  },
}

export const DOCK_CAMERA_IDS: CameraPresetId[] = [
  'exterior',
  'side',
  'rear',
  'cockpit',
]

export const MODEL_COCKPIT_CAMERAS: Record<
  'aventador' | 'urus' | 'huracan' | 'gallardo',
  { position: [number, number, number]; target: [number, number, number] }
> = {
  aventador: {
    position: [0.32, 0.96, -0.18],
    target: [0.18, 0.78, 1.2],
  },
  urus: {
    position: [0.22, 1.38, -0.42],
    target: [0.08, 1.04, 1.05],
  },
  huracan: {
    position: [0.32, 0.92, -0.14],
    target: [0.18, 0.74, 1.15],
  },
  gallardo: {
    position: [0.34, 1.04, -0.18],
    target: [0.18, 0.78, 1.15],
  },
}

export interface PerformanceStat {
  id: string
  label: string
  value: number
  decimals?: number
  prefix?: string
  suffix: string
  sublabel: string
}

export const PERFORMANCE_STATS: PerformanceStat[] = [
  {
    id: 'accel',
    label: '0–100 KM/H',
    value: 2.5,
    decimals: 1,
    suffix: 's',
    sublabel: 'Launch Control E-4WD',
  },
  {
    id: 'top-speed',
    label: 'TOP SPEED',
    value: 350,
    prefix: '>',
    suffix: ' km/h',
    sublabel: 'Aerodynamic V-Max Mode',
  },
  {
    id: 'power',
    label: 'COMBINED OUTPUT',
    value: 1015,
    suffix: ' CV',
    sublabel: '6.5L NA V12 + 3 Axial Flux Motors',
  },
  {
    id: 'redline',
    label: 'V12 REDLINE',
    value: 9500,
    suffix: ' RPM',
    sublabel: 'Naturally Aspirated L545',
  },
]

export interface AeroChapter {
  id: 'aero-vents' | 'carbon-monocoque' | 'scissor-doors'
  index: string
  eyebrow: string
  title: string
  metric: string
  metricLabel: string
  description: string
  highlights: string[]
}

export const AERO_CHAPTERS: AeroChapter[] = [
  {
    id: 'aero-vents',
    index: '01',
    eyebrow: 'ACTIVE AERODYNAMICS',
    title: 'SCULPTED FOR DOWNFORCE',
    metric: '+66%',
    metricLabel: 'REAR AERO LOAD VS AVENTADOR ULTIMAE',
    description:
      'Hexagonal side Y-intakes channel high-velocity air into the mid-mounted V12 radiators while the electro-hydraulic rear wing adapts in real time between Low Drag and High Downforce.',
    highlights: [
      '3-position adaptive rear spoiler',
      'Hexagonal high-exit dual exhaust diffusers',
      'Underbody vortex generators & carbon splitter',
    ],
  },
  {
    id: 'carbon-monocoque',
    index: '02',
    eyebrow: 'MONOFUSELAGE ARCHITECTURE',
    title: 'FORGED CARBON MONOCOQUE',
    metric: '40,000',
    metricLabel: 'NM/DEG TORSIONAL STIFFNESS',
    description:
      'Inspired by aeronautics, the entire front structure and passenger cell are forged in autoclave carbon composites—delivering 10% lighter mass and 25% greater rigidity.',
    highlights: [
      '100% Forged Composites® front crash structure',
      '1,772 kg dry weight with hybrid tri-motor layout',
      'Carbon-ceramic 410mm 10-piston braking system',
    ],
  },
  {
    id: 'scissor-doors',
    index: '03',
    eyebrow: 'ICONIC SILHOUETTE',
    title: 'UPWARD SCISSOR DOORS',
    metric: '68°',
    metricLabel: 'VERTICAL ARTICULATION ARC',
    description:
      'A signature reserved exclusively for V12 flagships since the Countach. Lightweight aluminum-carbon doors rise vertically to reveal a jet-fighter cockpit wrapped in Dinamica and matte weave.',
    highlights: [
      'Counter-balanced hydraulic upward hinges',
      'Three-screen HMI telemetry cockpit',
      'Bespoke Ad Personam contrast stitching',
    ],
  },
]

export const SHOWROOM_LOCATIONS = [
  "Sant'Agata Bolognese — Factory Atelier",
  'Milan — Via della Spiga Lounge',
  'London — South Kensington',
  'Monaco — Avenue Princess Grace',
  'Dubai — Sheikh Zayed Road',
  'Beverly Hills — Wilshire Blvd',
  'Tokyo — Aoyama Lounge',
]

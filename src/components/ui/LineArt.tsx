// Own line drawings in one style: the ornaments beside section names and the five growing-step icons.
// Step icons: lines take `currentColor`, small accents are berry blue. Section drawings have their own solid colours.
// Size comes from `className`.

interface ArtProps {
  className?: string;
}

// Five-point crown of a blueberry, centred on 0,0 (about 9 units wide).
const CROWN = 'M0-4.4 1.2-1.6 4.2-1.4 1.9.6 2.6 3.6 0 2-2.6 3.6-1.9.6-4.2-1.4-1.2-1.6Z';

const ACCENT = 'fill-blueberry stroke-blueberry';

// Solid colours of the section drawings: the brand ones on cream, lighter ones on dark sections.
const FOREST = 'var(--color-forest)';
const BLUEBERRY = 'var(--color-blueberry)';
const BERRY_RED = 'var(--color-berry)';
const CREAM = 'var(--color-cream)';
const DARK = 'var(--color-dark)';
const FOREST_ON_DARK = '#6FBF8B';
const BLUEBERRY_ON_DARK = '#8FACE0';

// Berry on a dark section, its crown cut out in the background colour; `r` is the radius.
function Berry({ x, y, r }: { x: number; y: number; r: number }) {
  const k = r / 9.5;
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={BLUEBERRY_ON_DARK} stroke={BLUEBERRY_ON_DARK} />
      <path d={CROWN} transform={`translate(${x + k} ${y - k}) rotate(14) scale(${k.toFixed(2)})`} fill={DARK} stroke={DARK} strokeWidth="0.7" />
    </>
  );
}

// Small leaf growing from x,y: `side` 1 = to the left, -1 = to the right. Takes the colour of its group.
function Leaf({ x, y, size, side }: { x: number; y: number; size: number; side: 1 | -1 }) {
  return <path transform={`translate(${x} ${y}) scale(${side * size} ${size})`} d="M0 0c-6 0-8.5-3-8.5-7 6 0 8.5 2.5 8.5 7Z" />;
}

// Blueberry flower: a round white bell hanging from the twig, with a light fold on its side.
function Flower({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0-4V0" stroke={FOREST_ON_DARK} />
      <path d="M0 0C-7.5.4-9 6.5-6.6 10.2-5.7 11.6-4.2 12-4.2 13L-5.6 15Q-2.8 13.8 0 15 2.8 13.8 5.6 15L4.2 13C4.2 12 5.7 11.6 6.6 10.2 9 6.5 7.5.4 0 0Z" fill={CREAM} stroke={CREAM} />
      <path d="M-3.4 3.2C-5 5-5 7.3-4 9" stroke="#B9B4C4" strokeWidth="1" />
      <path d="M-3.2.7Q0-2 3.2.7 0 2.2-3.2.7Z" fill={FOREST_ON_DARK} stroke={FOREST_ON_DARK} strokeWidth="0.8" />
    </g>
  );
}

// One drawing per section, 84x30, its right end looks at the section name.
const MOTIFS = {
  // Green mountains with a white top on a level blue line
  about: (
    <>
      <path d="M11 26 25 13l6 5.2L42 3l11.5 14 5.5-5L73 26Z" fill={FOREST} stroke={FOREST} />
      <path d="M42 3 36.2 11l3.2-1.2 2.6 2.8 2.7-2.8 3.4 1.2Z" fill="#fff" stroke="none" />
      <path d="M11 26 25 13l6 5.2L42 3l11.5 14 5.5-5L73 26" stroke={FOREST} />
      <path d="M1 26H83" stroke={BLUEBERRY} />
    </>
  ),
  // Three berries: three varieties
  varieties: (
    <>
      <g stroke={FOREST_ON_DARK}>
        <path d="M1 13C16 13 26 15 40 13" />
        <path d="M14 13.5C16 6 22 3 30 4 28 10 23 13.5 14 13.5ZM22 14.5c3 7 9 9 15 7.5-2-6-7-8.5-15-7.5Z" fill={FOREST_ON_DARK} />
      </g>
      <Berry x={46} y={14} r={5.5} />
      <Berry x={58} y={14} r={6.5} />
      <Berry x={73.5} y={14} r={9} />
    </>
  ),
  // A sprout growing into a bush; the last stem bends into its berry
  process: (
    <>
      <path d="M1 27H83" stroke={BLUEBERRY} />
      <path d="M14 27V22M36 27V15M62 27V15C62 10.5 63.5 8.5 66.6 7.5" stroke={FOREST} />
      <g fill={FOREST} stroke={FOREST}>
        <Leaf x={14} y={23} size={0.55} side={1} />
        <Leaf x={14} y={23} size={0.55} side={-1} />
        <Leaf x={36} y={22} size={0.85} side={1} />
        <Leaf x={36} y={17} size={0.85} side={-1} />
        <Leaf x={62} y={24} size={1} side={1} />
        <Leaf x={62} y={21} size={1} side={-1} />
        <Leaf x={62} y={15} size={0.9} side={1} />
      </g>
      <circle cx="71" cy="6.5" r="4.6" fill={BLUEBERRY} stroke={BLUEBERRY} />
    </>
  ),
  // Blueberry blossom
  gallery: (
    <>
      <path d="M1 7C24 2 50 4 83 8" stroke={FOREST_ON_DARK} />
      <g fill={FOREST_ON_DARK} stroke={FOREST_ON_DARK}><Leaf x={16} y={5} size={0.8} side={1} /></g>
      <Flower x={30} y={9} size={0.9} />
      <Flower x={50} y={9.5} size={0.98} />
      <Flower x={71} y={11} size={1.05} />
    </>
  ),
  // A path that leads to us
  contact: (
    <>
      <path d="M2 25C16 27 18 13 32 14s14 14 32 11" stroke={FOREST} strokeDasharray="0.1 4.6" strokeWidth="2.2" />
      <path d="M72 27c-6-6.5-9-10-9-15a9 9 0 0 1 18 0c0 5-3 8.5-9 15Z" fill={BERRY_RED} stroke={BERRY_RED} />
      <circle cx="72" cy="12" r="3.6" fill={CREAM} />
    </>
  ),
};

export type Motif = keyof typeof MOTIFS;

/** Ornament of a section, drawn for the left side of its name; mirror it with `-scale-x-100` for the right side. */
export function SectionMotif({ motif, className = '' }: ArtProps & { motif: Motif }) {
  return (
    <svg
      viewBox="0 0 84 30" aria-hidden="true" className={`overflow-visible ${className}`}
      fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
    >
      {MOTIFS[motif]}
    </svg>
  );
}

function StepIcon({ className = '', children }: ArtProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 48" aria-hidden="true" className={className}
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

/** Shovel in the ground. */
export function SoilIcon(props: ArtProps) {
  return (
    <StepIcon {...props}>
      <path d="M24 5v20M18.5 5h11M17.5 25h13v6c0 4-3 7-6.5 9.5-3.5-2.5-6.5-5.5-6.5-9.5Z" />
      <path d="M4 37c4-3 8-3 11-1M33 36c3-2 7-2 11 1" />
      <g className={ACCENT}><circle cx="9" cy="42" r="1" /><circle cx="39" cy="42" r="1" /></g>
    </StepIcon>
  );
}

/** Seedling on a mound. */
export function PlantingIcon(props: ArtProps) {
  return (
    <StepIcon {...props}>
      <path d="M5 41c7-9 31-9 38 0M24 34V17" />
      <path d="M24 26c-9 0-12-5-12-11 8 0 12 4 12 11ZM24 19c0-7 4-11 12-11 0 7-4 11-12 11Z" />
    </StepIcon>
  );
}

/** Drip line with a drop. */
export function WateringIcon(props: ArtProps) {
  return (
    <StepIcon {...props}>
      <path d="M4 9h40M24 9v4M11 9v3M37 9v3M11 17v3M37 17v3M8 42c8-5 24-5 32 0" />
      <path className={ACCENT} d="M24 17c4 5 6.5 8 6.5 11.5a6.5 6.5 0 0 1-13 0c0-3.5 2.5-6.5 6.5-11.5Z" />
      <path className="stroke-cream" d="M21 29a3 3 0 0 0 3 3" />
    </StepIcon>
  );
}

/** Plant with roots and food around them. */
export function FeedingIcon(props: ArtProps) {
  return (
    <StepIcon {...props}>
      <path d="M4 26h40M24 40V14M24 29c-2 5-7 4-9 9M24 29c2 5 7 4 9 9" />
      <path d="M24 20c-7 0-10-4-10-9 7 0 10 3 10 9ZM24 15c0-6 3-9 10-9 0 6-3 9-10 9Z" />
      <g className={ACCENT}>
        <circle cx="11" cy="32" r="1.6" /><circle cx="37" cy="32" r="1.6" />
        <circle cx="18" cy="43" r="1.6" /><circle cx="30" cy="43" r="1.6" />
      </g>
    </StepIcon>
  );
}

/** Berry above an open palm. */
export function HarvestIcon(props: ArtProps) {
  return (
    <StepIcon {...props}>
      <circle className={ACCENT} cx="26" cy="15" r="9.5" />
      <path className="fill-cream stroke-cream" d={CROWN} transform="translate(27 14) rotate(14)" strokeWidth="0.8" />
      <path d="M4 31h5c4 0 6 3 9 3h7c4 0 4 5 0 5h-7M28 37l10-7c4-2 7 2 4 5l-9 8c-2 1.5-4 2-6 2H17l-6-3H4" />
    </StepIcon>
  );
}

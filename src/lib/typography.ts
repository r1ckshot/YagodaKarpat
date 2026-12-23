// Shared type scale: section title (SectionHeader), item title, body text. Nothing else.
// Text size comes first (body ~26-30 px on PC, 20 px on phones); layouts adapt to it, never the other way round.
// The svh cap only trims it on very short, wide screens. Add only the colour where used (levels per background):
//   cream sections: item title `text-blueberry`, body `text-dark`;
//   dark sections:  item title `text-blueberry-light`, body `text-cream/90`.

/** Body text: every paragraph on the site. */
export const BODY_TEXT =
  'font-heading font-normal text-[clamp(1.25rem,min(0.875rem_+_0.9vw,3.5svh),1.875rem)] leading-[1.45] text-pretty';

/** Item title: a variety name, a growing step. */
export const ITEM_TITLE =
  'font-heading font-normal text-[clamp(1.75rem,min(1.1rem_+_1.6vw,5svh),2.75rem)] leading-[1.1]';

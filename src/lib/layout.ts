/** Phone section spacing, the same for every section: one distance from the section top to its heading.
 *  Phones only (below md, and phones held sideways); from md up each section sets its own `md:py-*` / `lg:py-*`. */
export const SECTION_SPACE =
  'py-[clamp(4.5rem,10svh,6rem)] max-md:justify-start [@media_(orientation:landscape)_and_(max-height:480px)]:py-14';

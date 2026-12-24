import { PiArrowsOutSimpleLight } from 'react-icons/pi';

/** Round badge in a photo's corner: tells that the photo opens full size. The parent button is a `group`. */
export default function ZoomHint() {
  return (
    <span aria-hidden="true" className="absolute bottom-3 right-3 size-10 rounded-full bg-cream/90 text-blueberry flex items-center justify-center shadow-md transition-colors duration-200 group-hover:bg-blueberry group-hover:text-cream">
      <PiArrowsOutSimpleLight size={22} />
    </span>
  );
}

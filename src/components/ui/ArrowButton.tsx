// Round previous / next button, the same in every photo carousel and in the lightbox.
// Own icon: a short bold arrow, symmetric in its box, so it sits exactly in the middle of the circle.

interface ArrowButtonProps {
  direction: 'prev' | 'next';
  label: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  className?: string;
}

export default function ArrowButton({ direction, label, onClick, disabled, className = '' }: ArrowButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`size-12 shrink-0 rounded-full border border-cream/40 bg-dark/65 text-cream flex items-center justify-center transition-colors duration-200 enabled:hover:bg-cream enabled:hover:text-dark disabled:opacity-35 focus:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-4 focus-visible:ring-offset-dark ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`size-6 ${direction === 'prev' ? '-scale-x-100' : ''}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 12h12M13 7l5 5-5 5" />
      </svg>
    </button>
  );
}

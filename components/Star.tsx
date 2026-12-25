export function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 0 13.8 10.2 24 12 13.8 13.8 12 24 10.2 13.8 0 12 10.2 10.2Z" />
    </svg>
  );
}

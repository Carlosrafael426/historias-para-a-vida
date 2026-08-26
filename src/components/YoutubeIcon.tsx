interface YoutubeIconProps {
  className?: string;
}

export function YoutubeIcon({ className = "h-5 w-5" }: YoutubeIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1" y="4.5" width="22" height="15" rx="4" fill="#FF0000" />
      <path fill="#FFFFFF" d="M10 8.5v7l6-3.5z" />
    </svg>
  );
}

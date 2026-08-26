interface TikTokIconProps {
  className?: string;
}

export function TikTokIcon({ className = "h-5 w-5" }: TikTokIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="6" fill="#000000" />
      <circle cx="10" cy="15.5" r="2.4" fill="#25F4EE" transform="translate(-0.6,0)" />
      <circle cx="10" cy="15.5" r="2.4" fill="#FE2C55" transform="translate(0.6,0)" />
      <circle cx="10" cy="15.5" r="2.2" fill="#FFFFFF" />
      <rect x="10" y="4.5" width="1.8" height="11" fill="#FFFFFF" />
      <path
        fill="#FFFFFF"
        d="M11.8 4.5c.3 2.1 1.9 3.7 4 4v2.3c-1.5-.1-2.9-.6-4-1.5z"
      />
    </svg>
  );
}

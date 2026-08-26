interface FacebookIconProps {
  className?: string;
}

export function FacebookIcon({ className = "h-5 w-5" }: FacebookIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M15.5 12.5h-2.2V20h-3v-7.5H8.7V10h1.6V8.4c0-1.9 1.1-3.4 3.4-3.4h2.2v2.6h-1.5c-.7 0-.9.4-.9 1v1.4h2.4l-.4 2.5z"
      />
    </svg>
  );
}

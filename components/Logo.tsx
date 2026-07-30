export default function Logo() {
  return (
    <svg
      className="h-12 w-12"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mapalzLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#facc15" />
        </linearGradient>
      </defs>
      <path
        d="M18 72C18 46.49 38.49 26 64 26c14.1 0 25.7 11.6 25.7 25.7v40.6c0 7.3 5.9 13.2 13.2 13.2s13.2-5.9 13.2-13.2V69.6c0-19.9-16.1-36-36-36S40 49.7 40 69.6V88.8c0 7.3 5.9 13.2 13.2 13.2S66.4 96.1 66.4 88.8V61.7c0-10.2-8.2-18.4-18.4-18.4S29.6 51.5 29.6 61.7V72"
        stroke="url(#mapalzLogoGradient)"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <circle cx="106" cy="86" r="10" fill="url(#mapalzLogoGradient)" />
    </svg>
  );
}

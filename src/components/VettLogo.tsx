export function VettLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 16H27L43 60L35 72H27L12 16Z" fill="currentColor" />
      <path d="M53 16H69L60 35L45 41L53 16Z" fill="currentColor" />
      <path
        d="M87 62C87 46.5 75.5 36 60.5 36C45 36 34 47.5 34 63C34 78.5 45.5 89 61.5 89C73.5 89 82.5 83 86 73.5H71.5C69.5 76.5 66 78 61.5 78C53.5 78 48.5 73.5 48 66.5H86.8C86.9 65 87 63.5 87 62ZM48.2 56.5C49.5 50 54.5 46.5 60.8 46.5C67.2 46.5 72 50 73 56.5H48.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

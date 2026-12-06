export default function Logo({ className = "w-8 h-8" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" className="fill-amber-700" />
      <path
        d="M10 21V15.5C10 13.8431 11.3431 12.5 13 12.5H27C28.6569 12.5 30 13.8431 30 15.5V21"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7.5 19.5C7.5 18.3954 8.39543 17.5 9.5 17.5C10.6046 17.5 11.5 18.3954 11.5 19.5V24.5H28.5V19.5C28.5 18.3954 29.3954 17.5 30.5 17.5C31.6046 17.5 32.5 18.3954 32.5 19.5V25.5C32.5 26.6046 31.6046 27.5 30.5 27.5H9.5C8.39543 27.5 7.5 26.6046 7.5 25.5V19.5Z"
        fill="white"
      />
      <path
        d="M11.5 27.5V30M28.5 27.5V30"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}


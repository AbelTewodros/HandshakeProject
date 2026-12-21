// Minimal inline stroke icons so we don't need an icon library.
const PATHS = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></>,
  chevronDown: <path d="M6 9l6 6 6-6" />,
  sliders: <><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></>,
  bell: <><path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15z" /><path d="M10 20a2 2 0 004 0" /></>,
  bookmark: <path d="M7 4h10v16l-5-4-5 4z" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  home: <><circle cx="12" cy="12" r="8.5" /><path d="M14.5 9.5l-1.5 3.5-3.5 1.5 1.5-3.5z" /></>,
  jobs: <><path d="M4 20V9h6v11M10 20V5h6v15M16 20v-8h4v8M3 20h18" /></>,
  career: <><path d="M3 9l9-4 9 4-9 4z" /><path d="M7 11v4c0 1.5 2.5 3 5 3s5-1.5 5-3v-4" /></>,
  sparkle: <path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" />,
  inbox: <><path d="M4 9l8-5 8 5v10H4z" /><path d="M4 9l8 6 8-6" /></>,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M8 3v4M16 3v4" /></>,
  people: <><circle cx="9" cy="9" r="3.5" /><path d="M3 20c0-3.5 2.5-6 6-6s6 2.5 6 6" /><circle cx="17" cy="9" r="2.5" /><path d="M17 14c2.5 0 4 2 4 5" /></>,
  employers: <><rect x="6" y="5" width="12" height="16" rx="1.5" /><circle cx="12" cy="11" r="2" /><path d="M9 17c.5-1.5 1.5-2.5 3-2.5s2.5 1 3 2.5M10 3h4" /></>,
  feed: <><rect x="4" y="4" width="16" height="13" rx="1" /><path d="M4 20h16" /></>,
  ladder: <><path d="M8 3L6 21M17 3l-2 18M7 8h9M6.5 13h9" /></>,
  rocket: <><path d="M14 4c3-1 6-1 6-1s0 3-1 6l-7 7-5-5z" /><path d="M8 12l-4 1 3-4M12 16l-1 4 4-3M5 19l2-2" /></>,
  qr: <><rect x="4" y="4" width="6" height="6" /><rect x="14" y="4" width="6" height="6" /><rect x="4" y="14" width="6" height="6" /><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2" /></>,
  chevronRight: <path d="M9 6l6 6-6 6" />,
  money: <><rect x="3" y="7" width="16" height="11" rx="1.5" /><circle cx="11" cy="12.5" r="2.5" /><path d="M6 4h15v11" /></>,
  pin: <><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  info: <><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8v.01" /></>,
  more: <path d="M5 12h.01M12 12h.01M19 12h.01" strokeWidth="2.4" />,
  external: <><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" /></>,
};

export default function Icon({ name, size = 20, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

const P={
  search:<><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></>,
  x:<path d="M6 6l12 12M18 6 6 18"/>,
  sliders:<><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></>,
  sun:<><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></>,
  moon:<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>,
  monitor:<><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></>,
  grid:<><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></>,
  list:<><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/></>,
  compare:<><rect x="3.5" y="4" width="7" height="16" rx="1.8"/><rect x="13.5" y="4" width="7" height="16" rx="1.8"/><path d="M6 15h2M16 11h2"/></>,
  check:<path d="m5 12.5 4.5 4.5L19 7.5"/>,
  plus:<path d="M12 5v14M5 12h14"/>,
  left:<path d="m15 5-7 7 7 7"/>,
  right:<path d="m9 5 7 7-7 7"/>,
  down:<path d="m5 9 7 7 7-7"/>,
  download:<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>,
  copy:<><rect x="9" y="9" width="11" height="11" rx="2.2"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H16"/></>,
  trash:<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>,
  info:<><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".7" fill="currentColor"/></>,
  lock:<><rect x="5" y="11" width="14" height="9" rx="2.2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></>,
  flask:<><path d="M9.5 3.5h5M10.5 3.5v5.2L5 18.2a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5.5-9.5V3.5"/><path d="M7.8 14.5h8.4"/></>,
  history:<><path d="M4 12a8 8 0 1 0 2.6-5.9L4 8.5"/><path d="M4 4v4.5h4.5M12 8v4.3l2.8 1.7"/></>,
  star:<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z"/>,
  image:<><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4.5 3.5 3L16 12l4 4"/></>,
  sort:<path d="M7 4v16M3.5 7.5 7 4l3.5 3.5M17 20V4M13.5 16.5 17 20l3.5-3.5"/>,
};
export function Icon({n,s=18,...p}){
  return <svg className="ic" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...p}>{P[n]}</svg>;
}
export function Logo({size=30}){
  return <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#35a2ff"/><stop offset="1" stopColor="#0a5fd8"/></linearGradient></defs>
    <rect width="32" height="32" rx="8" fill="url(#lg)"/>
    <g fill="none" stroke="#fff" strokeWidth="1.4">
      <ellipse cx="16" cy="16" rx="9" ry="3.6"/>
      <ellipse cx="16" cy="16" rx="9" ry="3.6" transform="rotate(60 16 16)"/>
      <ellipse cx="16" cy="16" rx="9" ry="3.6" transform="rotate(120 16 16)"/>
    </g>
    <circle cx="16" cy="16" r="2.3" fill="#fff"/>
  </svg>;
}

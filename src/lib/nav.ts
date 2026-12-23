/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#services', label: 'Tours' },
  { href: '#place', label: 'The place' },
  { href: '#table', label: 'What’s included' },
  { href: '#rain', label: 'If it rains', header: false },
  { href: '#light', label: 'Sunsets' },
  { href: '#questions', label: 'Questions', header: false },
  { href: '#visit', label: 'Visit' },
];

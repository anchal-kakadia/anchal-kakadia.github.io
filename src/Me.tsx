import {useId, type ReactNode} from 'react';
import type {Hobby} from './content';

// Anchal's photo, the same one as on LinkedIn. Each hobby shows as a badge beside it.
const ink = '#17132f';
const badges: Record<Hobby, ReactNode> = {
  Cook: <path d="M-30 4C-58 -6 -48 -44 -22 -38C-14 -60 14 -60 22 -38C48 -44 58 -6 30 4V34H-30ZM-30 16H30" fill="#ffffff" stroke={ink} strokeWidth="6" strokeLinejoin="round" />,
  Pickleball: <g stroke={ink} strokeWidth="6"><path d="M-8 12L-34 44" strokeWidth="13" strokeLinecap="round" /><rect x="-28" y="-46" width="50" height="62" rx="20" fill="#6b5fb0" transform="rotate(38)" /><circle cx="-30" cy="-26" r="13" fill="#d8f05a" strokeWidth="5" /></g>,
  Run: <g stroke={ink} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"><path d="M-46 -18C-34 -8 -20 -12 -14 -28L18 -4C28 4 48 2 48 18V26H-46Z" fill="#6b5fb0" /><path d="M-46 26H48" stroke="#ffffff" strokeWidth="9" /><path d="M-4 -14L-12 -4M8 -6L0 4" fill="none" stroke="#ffffff" strokeWidth="5" /></g>,
  Sing: <g stroke={ink} strokeWidth="6" strokeLinejoin="round"><path d="M-4 -4L-36 40L-26 48L14 12Z" fill="#6b5fb0" /><circle cx="16" cy="-16" r="26" fill="#ffffff" /><path d="M0 -30L32 -2M-4 -12L20 8M12 -40L40 -16" strokeWidth="3" /></g>,
  Dance: <g stroke={ink} strokeWidth="7" strokeLinejoin="round"><path d="M-20 28V-32L30 -44V16" fill="none" /><path d="M-20 -14L30 -26" /><ellipse cx="-32" cy="30" rx="13" ry="10" fill="#6b5fb0" /><ellipse cx="18" cy="18" rx="13" ry="10" fill="#6b5fb0" /></g>,
};

export function Me({hobby, label}: {hobby?: Hobby; label: string}) {
  const clip = useId();
  return (
    <svg className="me" viewBox="0 0 640 640" role="img" aria-label={label}>
      <defs><clipPath id={clip}><circle cx="320" cy="320" r="290" /></clipPath></defs>
      <image href="anchal.jpg" x="8" y="-48" width="669" height="736" clipPath={`url(#${clip})`} />
      {hobby && <g transform="translate(540 530)"><g className="me-badge"><circle r="86" fill="#ffffff" /><circle r="76" fill="#ffd9ce" />{badges[hobby]}</g></g>}
    </svg>
  );
}

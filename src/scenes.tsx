import type {CSSProperties, ReactNode} from 'react';

// Drawing helpers, and the scenes used outside the demos.
export const move = (x: number, y: number, r = 0, s = 1, delay = 0): CSSProperties => ({
  transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`,
  transitionDelay: `${delay}ms`,
});
export const show = (on: boolean): CSSProperties => ({opacity: on ? 1 : 0});
export const Frame = ({label, children}: {label: string; children: ReactNode}) => (
  <svg className="scene" viewBox="0 0 640 440" role="img" aria-label={label}>{children}</svg>
);

/* ---------- Grocery scan ---------- */
const ink = {stroke: '#12302a', strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
const art: Record<string, ReactNode> = {
  Milk: <g {...ink}><path d="M-24 -22L-12 -46H12L24 -22V46H-24Z" fill="#ffffff" /><path d="M-24 -22H24M-12 -46V-54H12V-46" fill="#ffffff" /><path d="M-24 2H24V26H-24Z" fill="#6aa9d8" /></g>,
  Tomatoes: <g {...ink}><circle cx="14" cy="8" r="27" fill="#c93a26" /><circle cx="-16" cy="14" r="27" fill="#e04e35" /><path d="M-30 -10Q-16 -4 -4 -10M-16 -8V-20" fill="none" stroke="#2f6b1f" strokeWidth="5" /></g>,
  Bananas: <g {...ink}><path d="M-42 -14C-30 34 22 46 46 10C22 20 -8 6 -24 -26Z" fill="#f3c93b" /><path d="M-36 -20C-16 18 20 28 46 10C22 8 0 -8 -14 -32Z" fill="#f9da66" /><path d="M-36 -18L-32 -34L-16 -32" fill="#7a5a18" /></g>,
  Bread: <g {...ink}><path d="M-44 34V-2C-62 -34 -26 -42 0 -38C26 -42 62 -34 44 -2V34Z" fill="#d99a52" /><path d="M-20 -22L-10 -4M4 -24L14 -6M26 -20L34 -4" fill="none" stroke="#8a5320" strokeWidth="4" /></g>,
  Carrots: <g {...ink}><path d="M42 36L-20 0C-34 -16 -18 -32 -2 -20Z" fill="#f08a35" /><path d="M-20 -20C-40 -22 -46 -36 -40 -46M-18 -22C-22 -40 -14 -48 -6 -50" fill="none" stroke="#3f8a2b" strokeWidth="7" /></g>,
  Cheese: <g {...ink}><path d="M-46 6L30 -32C44 -26 48 -12 46 6V34H-46Z" fill="#f7cf5a" /><path d="M-46 6H46" fill="none" /><circle cx="-18" cy="20" r="6" fill="#d9a62e" /><circle cx="18" cy="20" r="7" fill="#d9a62e" /></g>,
};
// [name, pile x, y, rotation, days left]; 0 days means the scan was unsure.
const groceries: [string, number, number, number, number][] = [
  ['Milk', 206, 168, -8, 2], ['Tomatoes', 262, 298, 6, 3], ['Bananas', 432, 300, -10, 4],
  ['Bread', 334, 176, 5, 5], ['Carrots', 148, 298, 24, 12], ['Cheese', 474, 186, 12, 0],
];

export function GroceryScan({step, checked}: {step: number; checked: boolean}) {
  return (
    <Frame label="A pile of groceries is scanned by a phone camera and becomes a pantry list sorted by days left, with one item marked to check.">
      <path d="M40 372H600" stroke="#12302a" strokeOpacity=".3" strokeWidth="6" strokeLinecap="round" style={show(step < 2)} />
      <g style={show(step === 2)}>
        <rect x="2" y="2" width="636" height="436" rx="20" fill="#ffffff" />
        {[1, 2, 3, 4, 5].map(i => <path key={i} d={`M24 ${10 + i * 70}H616`} stroke="#12302a" strokeOpacity=".14" strokeWidth="2" />)}
      </g>
      {groceries.map(([name, x, y, r, left], i) => ({name, x, y, r, i, days: left || (checked ? 14 : 0)})).map(({name, x, y, r, i, days}) => (
        <g key={name}>
          <g style={step === 2 ? move(62, 45 + i * 70, 0, 0.5, i * 90) : step === 1 ? move(150 + (i % 3) * 170, i < 3 ? 144 : 304, 0, 1.15, i * 30) : move(x, y, r, 1.3, i * 30)}>
            {art[name]}
            <path d="M-54 -42V-58H-38M38 -58H54V-42M54 42V58H38M-38 58H-54V42" fill="none" stroke={days ? '#12302a' : '#b3321f'} strokeWidth="4" style={{...show(step === 1), transitionDelay: step === 1 ? `${300 + i * 130}ms` : '0ms'}} />
          </g>
          <g style={{...show(step === 2), transitionDelay: step === 2 ? `${380 + i * 90}ms` : '0ms'}} className="scene-text">
            <text x="112" y={53 + i * 70}>{name}</text>
            {days > 0 ? <>
              <rect x="262" y={39 + i * 70} width="220" height="12" rx="6" fill="#12302a" fillOpacity=".12" />
              <rect x="262" y={39 + i * 70} width={(220 * Math.min(days, 14)) / 14} height="12" rx="6" fill={days <= 3 ? '#b3321f' : '#2c7a63'} />
              <text x="616" y={53 + i * 70} textAnchor="end">{`${days} days`}</text>
            </> : <text x="616" y={53 + i * 70} textAnchor="end" style={{fill: '#b3321f'}}>Unsure, please check</text>}
          </g>
        </g>
      ))}
      <g style={show(step === 1)}>
        <path d="M60 84V44H100M540 44H580V84M580 356V396H540M100 396H60V356" fill="none" stroke="#12302a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <g style={{transform: `translateY(${step === 0 ? 50 : 386}px)`, transitionDuration: '1500ms'}}><path d="M70 0H570" stroke="#b3321f" strokeWidth="5" strokeLinecap="round" /></g>
      </g>
    </Frame>
  );
}

/* ---------- Sending a skill to the to-learn list ---------- */
export function SendSkill({name, sent}: {name: string; sent: boolean}) {
  const short = name.length > 16 ? `${name.slice(0, 15)}…` : name;
  return (
    <svg className="scene" viewBox="0 0 640 200" role="img" aria-label={sent ? `${name} flies on a paper plane to a to-learn list.` : `A note that says ${name}, next to a to-learn list.`}>
      <path d="M176 130C260 10 340 20 420 92" fill="none" stroke="var(--color-text-secondary)" strokeOpacity=".5" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
      <g className="scene-text">
        <rect x="414" y="16" width="216" height="172" rx="14" fill="var(--color-background-muted)" /><text x="434" y="52" fontWeight="700">To learn</text>
        <path d="M434 72H610" stroke="var(--color-border)" strokeWidth="3" />
        <text x="434" y="108" style={{opacity: sent ? 1 : 0, transition: 'opacity 500ms ease-out 1700ms', fill: 'var(--color-text-accent)'}}>{short}</text>
        <path d="M434 130H590M434 160H560" stroke="var(--color-border)" strokeWidth="8" strokeLinecap="round" />
      </g>
      <g className={sent ? 'note note-gone' : 'note'}>
        <rect x="10" y="82" width="216" height="72" rx="10" fill="var(--color-accent)" />
        <text x="118" y="126" textAnchor="middle" className="scene-text" style={{fill: 'var(--color-on-accent)'}}>{short}</text>
      </g>
      {sent && <g className="plane"><path d="M-34 -4L36 -26L10 26L-4 8Z" fill="var(--color-accent)" /><path d="M36 -26L-4 8L-8 26L4 14" fill="var(--color-text-accent)" stroke="var(--color-background-surface)" strokeWidth="2" /></g>}
    </svg>
  );
}

/* ---------- Where a new skill travels ---------- */
const stops = [
  ['Browser', 'React finds no match in my skills, so', 'fetch() POSTs the name as JSON'],
  ['API', 'A Google Apps Script web app validates it', 'and takes a lock, so requests can’t clash'],
  ['Storage', 'Google Sheets gets a new row, or a higher', 'count if someone asked before'],
  ['Email', 'MailApp tells me about each new skill,', 'capped at 20 emails a day'],
  ['Sync', 'Every 15 minutes, launchd runs Python on my', 'Mac, which polls the API and updates Notes'],
];
export function SkillRoute({name}: {name: string}) {
  return (
    <svg className="route" viewBox="0 0 352 410" role="img" aria-label={`How ${name} travels. ${stops.map(s => `${s[0]}: ${s[1]} ${s[2]}.`).join(' ')}`}>
      <path d="M17 24V352" stroke="var(--color-border)" strokeWidth="4" strokeLinecap="round" />
      <path className="route-line" pathLength={1} d="M17 24V352" stroke="var(--color-accent)" strokeWidth="4" strokeLinecap="round" />
      {stops.map(([title, ...lines], i) => (
        <g key={title} transform={`translate(0 ${24 + i * 82})`}>
          <circle cx="17" r="13" fill="var(--color-background-surface)" stroke="var(--color-border)" strokeWidth="3" />
          <g className="route-stop" style={{animationDelay: `${200 + i * 700}ms`}}><circle cx="17" r="13" fill="var(--color-accent)" /><path d="M11 0L15.500 4.500L23.500 -4.500" fill="none" stroke="var(--color-on-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>
          <text x="44" y="5" fontWeight="700">{title}</text>
          {lines.map((line, n) => <text key={line} x="44" y={26 + n * 19} className="route-note">{line}</text>)}
        </g>
      ))}
    </svg>
  );
}

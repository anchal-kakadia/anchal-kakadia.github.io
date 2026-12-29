import {useEffect, useRef, useState} from 'react';
import {Grid} from '@astryxdesign/core/Grid';
import {VStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import {ToggleButton, ToggleButtonGroup} from '@astryxdesign/core/ToggleButton';
import {chapters} from './content';

// My career drawn like a Git history. Degrees sit on the main line, internships branch off and merge back,
// and today's two roles are two open branches of equal weight.
const W = 1200, H = 150, MAIN = 88, SIDE = 34, STEP = W / chapters.length;
const at = (i: number) => STEP * (i + 0.5);
const internships = ['MahiTech', 'Tailon Labs'];
const last = chapters.length - 1, fork = at(last) - 90;
const ends = [MAIN - 48, MAIN + 40];

const nodes = chapters.map((ch, i) =>
  i === last ? ends.map(y => [at(i), y]) : [[at(i), internships.includes(ch.label) ? SIDE : MAIN]]);
const lines = [
  {d: `M4 ${MAIN} H${fork}`, delay: 0, time: 1500},
  ...chapters.flatMap((ch, i) => internships.includes(ch.label) ? [{
    d: `M${at(i) - 110} ${MAIN} C${at(i) - 70} ${MAIN} ${at(i) - 80} ${SIDE} ${at(i) - 40} ${SIDE} H${at(i) + 40} C${at(i) + 80} ${SIDE} ${at(i) + 70} ${MAIN} ${at(i) + 110} ${MAIN}`,
    delay: 1500 * (at(i) - 110) / fork, time: 500,
  }] : []),
  ...ends.map(y => ({d: `M${fork} ${MAIN} C${fork + 42} ${MAIN} ${fork + 28} ${y} ${fork + 70} ${y} H${W - 4}`, delay: 1500, time: 600})),
];

export function Timeline() {
  const [now, setNow] = useState(last);
  const drawing = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!drawing.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const runs = [...drawing.current.children].map((p, i) => p.animate(
      [{strokeDasharray: '1 2', strokeDashoffset: '1.01'}, {strokeDasharray: '1 2', strokeDashoffset: '0'}],
      {duration: lines[i].time, delay: lines[i].delay, fill: 'backwards', easing: 'linear'},
    ));
    return () => runs.forEach(r => r.cancel());
  }, []);
  const c = chapters[now];
  return (
    <VStack gap={4}>
      <VStack gap={2}>
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" style={{display: 'block', width: '100%', height: 'auto', overflow: 'visible'}}>
          <g ref={drawing} fill="none" stroke="var(--color-accent)" strokeWidth="4" strokeLinecap="round">
            {lines.map(l => <path key={l.d} d={l.d} pathLength={1} />)}
          </g>
          {nodes.map((group, i) => group.map(([x, y]) => (
            <circle key={`${x} ${y}`} cx={x} cy={y} r={i === now ? 13 : 9} fill={i === now ? 'var(--color-text-primary)' : 'var(--color-accent)'} />
          )))}
        </svg>
        <ToggleButtonGroup label="Career chapters" value={String(now)} onChange={v => typeof v === 'string' && setNow(Number(v))} style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(9.5rem, 45%), 1fr))', width: '100%'}}>
          {chapters.map((ch, i) => (
            <ToggleButton key={ch.label} value={String(i)} label={`${ch.when}, ${ch.label}`}>{`${ch.when}: ${ch.label}`}</ToggleButton>
          ))}
        </ToggleButtonGroup>
      </VStack>
      <Grid columns={{minWidth: 280, max: 2}} gap={6} aria-live="polite">
        {c.roles.map(r => (
          <VStack key={r.place} gap={2}>
            <VStack gap={0.5}>
              <Text type="large" weight="semibold">{r.place}</Text>
              <Text color="secondary">{r.since ? `${r.role}, ${r.since}` : r.role}</Text>
            </VStack>
            <Text>{r.text}</Text>
          </VStack>
        ))}
      </Grid>
    </VStack>
  );
}

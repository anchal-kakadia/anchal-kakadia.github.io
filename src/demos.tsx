import {useEffect, useRef, useState, type KeyboardEvent, type ReactNode} from 'react';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Switch} from '@astryxdesign/core/Switch';
import {Frame, GroceryScan, move, show} from './scenes';

// Small re-creations with invented data. They show how something feels to use, not how an employer built it.
const tap = (label: string, onPress: () => void) => ({
  className: 'tap', role: 'button', tabIndex: 0, 'aria-label': label, onClick: onPress,
  onKeyDown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPress(); } },
});
const Panel = ({scene, status, children}: {scene: ReactNode; status: string; children: ReactNode}) => (
  <VStack gap={3}>
    {scene}
    <HStack gap={3} wrap="wrap" align="center" style={{minHeight: 'var(--spacing-9)'}}>{children}</HStack>
    <Text weight="medium" aria-live="polite" style={{minHeight: '2lh'}}>{status}</Text>
  </VStack>
);

/* ---------- Packing line: count potatoes, and wait for enough before showing a result ---------- */
const kinds = [{name: 'Small', a: 20, b: 11}, {name: 'Medium', a: 27, b: 15}, {name: 'Large', a: 35, b: 20}];
const queue = [1, 0, 2, 1, 1, 0, 1, 2, 0, 1, 2, 1, 0, 1, 1, 2, 0, 1];
const enough = 10;
const potato = (a: number, b: number) =>
  `M${-a} ${b * 0.2} C${-a * 0.8} ${-b} ${-a * 0.2} ${-b * 1.25} ${a * 0.3} ${-b} S${a * 0.9} ${-b * 0.5} ${a} ${-b * 0.1} C${a * 0.8} ${b * 0.7} ${a * 0.3} ${b * 1.15} ${-a * 0.2} ${b} S${-a * 0.9} ${b * 0.7} ${-a} ${b * 0.2}Z`;

export function PackingDemo() {
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);
  const full = count === queue.length;
  useEffect(() => {
    if (!running) return;
    if (full) { setRunning(false); return; }
    const t = setTimeout(() => setCount(c => c + 1), 420);
    return () => clearTimeout(t);
  }, [running, count, full]);
  const next = () => { if (!full) { setCount(count + 1); } };
  const counted = queue.slice(0, count);
  const tally = kinds.map((_, k) => counted.filter(q => q === k).length);
  const seen = [0, 0, 0];
  return (
    <Panel
      status={count === 0 ? 'Run the line, or press the potato under the camera.'
        : count < enough ? `${count} counted. I won’t show a result until there are ${enough}.`
        : `${count} counted: ${kinds.map((k, i) => `${Math.round((tally[i] / count) * 100)}% ${k.name.toLowerCase()}`).join(', ')}.`}
      scene={
        <Frame label={`A belt carries potatoes under a camera into three crates. ${count} counted.`}>
          <rect x="-10" y="84" width="660" height="94" rx="14" fill="#5b3a30" />
          {[40, 152, 264, 376, 488, 600].map(x => <circle key={x} cx={x} cy="194" r="14" fill="#8a5f50" />)}
          <path d="M56 78H104L122 172H38Z" fill="#fff6ea" fillOpacity=".5" />
          <path d="M80 0V22" stroke="#3a1710" strokeWidth="9" /><rect x="40" y="18" width="80" height="46" rx="9" fill="#3a1710" /><circle cx="80" cy="64" r="15" fill="#3a1710" /><circle cx="80" cy="66" r="7" fill="#ffd9b8" />
          {kinds.map((k, i) => (
            <g key={k.name} className="scene-text">
              <rect x={6 + i * 216} y="250" width="196" height="138" rx="12" fill="#f1cdb1" stroke="#a87455" strokeWidth="4" />
              <text x={12 + i * 216} y="422">{k.name}</text><text x={200 + i * 216} y="422" textAnchor="end" fontWeight="700">{count >= enough ? `${Math.round((tally[i] / count) * 100)}%` : tally[i]}</text>
            </g>
          ))}
          {queue.map((k, i) => {
            const {a, b} = kinds[k];
            const n = i < count ? seen[k]++ : 0;
            const style = i < count ? move(46 + k * 216 + (n % 3) * 58, 362 - Math.floor(n / 3) * 38, -8, 1) : move(80 + (i - count) * 82, 132, (i % 3) * 9 - 9);
            return (
              <g key={i} style={style}>
                <g {...(i === count ? tap(`Count this ${kinds[k].name.toLowerCase()} potato`, next) : {})}>
                  <path d={potato(a, b)} fill="#d9652b" stroke="#3a1710" strokeOpacity=".4" strokeWidth="2" />
                  <path d={`M${-a * 0.4} ${-b * 0.3}q5 3 10 0M${a * 0.15} ${b * 0.35}q5 3 9 0`} fill="none" stroke="#3a1710" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
                </g>
              </g>
            );
          })}
        </Frame>
      }>
      {full ? <Button label="Start again" variant="primary" onClick={() => setCount(0)} />
        : <Button label={running ? 'Pause' : 'Run the line'} variant="primary" onClick={() => { setRunning(!running); }} />}
      <Button label="Count one" isDisabled={full || running} onClick={next} />
    </Panel>
  );
}

/* ---------- Board: move first, confirm after, undo if saving fails ---------- */
const columns = ['To do', 'Doing', 'Done'];
const tasks = ['Plan launch', 'Fix a typo', 'Book a room', 'Send notes', 'Test on phone'];
export function BoardDemo() {
  const [at, setAt] = useState([0, 0, 1, 1, 2]);
  const [saving, setSaving] = useState<number[]>([]);
  const [failNext, setFailNext] = useState(false);
  const [status, setStatus] = useState('Press a card to move it along.');
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const press = (i: number) => {
    if (saving.includes(i)) return;
    const from = at[i], to = (from + 1) % 3, fails = failNext;
    const put = (c: number) => setAt(v => v.map((x, n) => (n === i ? c : x)));
    put(to);
    setSaving(v => [...v, i]);
    setStatus(`“${tasks[i]}” moved right away. The save is still on its way.`);
    timers.current.push(window.setTimeout(() => {
      setSaving(v => v.filter(n => n !== i));
      if (fails) { put(from); setFailNext(false); setStatus(`That save failed, so “${tasks[i]}” went back to ${columns[from]}.`); }
      else { setStatus(`Saved. “${tasks[i]}” is in ${columns[to]}.`); }
    }, 1100));
  };
  const rows = [0, 0, 0];
  return (
    <Panel status={status} scene={
      <Frame label="A board with three columns. Press a card to move it to the next column.">
        {columns.map((c, i) => <g key={c} className="scene-text"><rect x={4 + i * 214} y="46" width="204" height="390" rx="12" fill="#1b463c" /><text x={16 + i * 214} y="30">{c}</text></g>)}
        {tasks.map((t, i) => {
          const wait = saving.includes(i);
          return (
            <g key={t} style={move(106 + at[i] * 214, 92 + rows[at[i]]++ * 75)}>
              <g {...tap(`Move “${t}” to ${columns[(at[i] + 1) % 3]}`, () => press(i))}>
                <rect x="-92" y="-32" width="184" height="64" rx="10" style={{fill: wait ? '#f0c35a' : '#ffffff'}} />
                <text x="-78" y="-1" className="scene-text-dark" style={{fontSize: 21}}>{t}</text>
                <text x="-78" y="22" style={{font: "500 17px 'Figtree Variable', sans-serif", fill: '#3d5a52'}}>{wait ? 'Saving…' : 'Saved'}</text>
              </g>
            </g>
          );
        })}
      </Frame>
    }>
      <Switch label="Make the next save fail" value={failNext} onChange={setFailNext} />
    </Panel>
  );
}

/* ---------- KitchenIQ: photo, draft, person checks, save once ---------- */
export function KitchenDemo() {
  const [step, setStep] = useState(0);
  const [checked, setChecked] = useState(false);
  const [saves, setSaves] = useState(0);
  useEffect(() => {
    if (step !== 1) return;
    const t = setTimeout(() => { setStep(2); }, 2300);
    return () => clearTimeout(t);
  }, [step]);
  const status = step === 0 ? 'Here’s the shopping. Take a photo to add it.' : step === 1 ? 'Reading the photo…'
    : !checked ? 'Five items are clear. The last one needs a person.' : saves === 0 ? 'All six are checked. Nothing is saved until you say so.'
    : saves === 1 ? 'Six items saved. Now press it again, like you would on a bad connection.' : `Pressed ${saves} times, and still six items. No duplicates.`;
  return (
    <Panel status={status} scene={<GroceryScan step={step} checked={checked} />}>
      {step < 2 ? <Button label="Take a photo" variant="primary" isDisabled={step === 1} onClick={() => { setStep(1); }} />
        : !checked ? <Button label="Yes, it’s cheese" variant="primary" onClick={() => { setChecked(true); }} />
        : <Button label={saves ? 'Save again' : 'Save to pantry'} variant="primary" onClick={() => { setSaves(saves + 1); }} />}
      {step === 2 && <Button label="Start again" onClick={() => { setStep(0); setChecked(false); setSaves(0); }} />}
    </Panel>
  );
}

/* ---------- Voice agent: a conversation that fills in the answers ---------- */
const bars = [0.5, 1.1, 1.9, 1.3, 2.3, 0.9, 1.6, 2.6, 1.2, 0.7, 2.1, 1.5, 2.8, 1.8, 0.8, 1.4, 2.4, 1.1, 2, 0.6];
const talk: {field: string; ask: string; options: string[]}[] = [
  {field: 'Where', ask: 'Let’s plan a trip. Where would you like to go?', options: ['Beach', 'Mountains', 'City']},
  {field: 'Who', ask: 'Good choice. Who’s coming with you?', options: ['Just me', 'Friends', 'Family']},
  {field: 'When', ask: 'And when do you want to leave?', options: ['Friday', 'In spring', 'Right now']},
];
export function VoiceDemo() {
  const [answers, setAnswers] = useState<string[] | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const q = answers ? talk[answers.length] : undefined;
  useEffect(() => {
    if (!speaking) return;
    const t = setTimeout(() => setSpeaking(false), 1800);
    return () => clearTimeout(t);
  }, [speaking, answers]);
  const say = (given: string[]) => {
    setAnswers(given);
    setSpeaking(true);
  };
  return (
    <Panel
      status={!answers ? 'Answer three questions and watch the form fill itself in.' : q ? `“${q.ask}”` : 'A conversation in, tidy data out.'}
      scene={
        <Frame label={`A voice agent. ${talk.map((t, i) => `${t.field}: ${answers?.[i] ?? 'empty'}`).join(', ')}.`}>
          {bars.map((h, i) => <rect key={i} className={speaking ? 'wave-bar wave-on' : 'wave-bar'} x={26 + i * 31} y={92 - h * 22} width="14" height={h * 44} rx="7" fill={i % 3 ? '#8cc8ff' : '#ffd27a'} style={{animationDelay: `${(i * 137) % 420}ms`, opacity: speaking ? 1 : 0.45}} />)}
          <g className="scene-text">
            <rect x="26" y="196" width="588" height="232" rx="18" fill="#223a63" />
            {talk.map((t, i) => (
              <g key={t.field} style={{fontSize: 28}}>
                <text x="52" y={250 + i * 68}>{t.field}</text><rect x="190" y={214 + i * 68} width="400" height="52" rx="10" fill="#14233f" stroke={answers?.length === i ? '#8cc8ff' : 'none'} strokeWidth="3" />
                <text x="210" y={250 + i * 68} style={{...show(!!answers?.[i]), transition: 'opacity 300ms'}}>{answers?.[i]}</text>
              </g>
            ))}
          </g>
        </Frame>
      }>
      {!answers ? <Button label="Start the conversation" variant="primary" onClick={() => say([])} />
        : q ? q.options.map(o => <Button key={o} label={o} size="sm" onClick={() => say([...answers, o])} />)
        : <Button label="Start again" onClick={() => { setSpeaking(false); setAnswers(null); }} />}
    </Panel>
  );
}

/* ---------- Offline shop: orders wait on the device until the signal is back ---------- */
export function OrdersDemo() {
  const [online, setOnline] = useState(false);
  const [taken, setTaken] = useState(0);
  const [synced, setSynced] = useState(0);
  const waiting = taken - synced;
  useEffect(() => {
    if (!online || !waiting) return;
    const t = setTimeout(() => { setSynced(s => s + 1); }, 550);
    return () => clearTimeout(t);
  }, [online, waiting]);
  const full = taken === 5;
  return (
    <Panel
      status={!taken ? 'The internet is down. Take an order anyway.' : waiting ? (online ? 'Back online. Sending what was saved…' : `${waiting} saved on the device. ${full ? 'Now turn the signal on.' : 'Take another, or turn the signal on.'}`) : `All ${taken} in the cloud. Nothing was lost.`}
      scene={
        <Frame label={`${waiting} orders on the tablet, ${synced} in the cloud. The signal is ${online ? 'on' : 'off'}.`}>
          <rect x="30" y="100" width="270" height="316" rx="24" fill="#3a2a05" /><rect x="48" y="118" width="234" height="280" rx="10" fill="#fff7dc" />
          <path d="M414 176C352 176 352 96 412 94C420 32 516 24 532 84C606 80 612 176 548 176Z" fill={online ? '#ffffff' : '#ecc75f'} stroke="#3a2a05" strokeWidth="5" />
          <path d="M306 216C340 212 372 202 400 184" fill="none" stroke="#3a2a05" strokeWidth="6" strokeLinecap="round" strokeDasharray={online ? '0' : '3 16'} />
          <path d="M340 186L374 224M374 186L340 224" stroke="#a3281a" strokeWidth="8" strokeLinecap="round" style={show(!online)} />
          {[0, 1, 2, 3, 4].map(i => (
            <g key={i} style={{...(i < synced ? move(482, 214 + i * 46, 0, 0.95) : i < taken ? move(165, 152 + i * 53) : move(165, 40, 0, 0.6)), opacity: i < taken ? 1 : 0}}>
              <rect x="-96" y="-20" width="192" height="40" rx="7" fill="#ffffff" stroke="#3a2a05" strokeWidth="3" />
              <text x="-80" y="8" style={{font: "600 22px 'Figtree Variable', sans-serif", fill: '#3a2a05'}}>{`Order ${i + 1}`}</text>
              <path d="M58 0L68 9L82 -9" fill="none" stroke="#2f7d3b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
        </Frame>
      }>
      {full && !waiting ? <Button label="Start again" variant="primary" onClick={() => { setTaken(0); setSynced(0); setOnline(false); }} />
        : <Button label="Take an order" variant="primary" isDisabled={full} onClick={() => { setTaken(taken + 1); }} />}
      <Switch label="Signal" value={online} onChange={setOnline} />
    </Panel>
  );
}

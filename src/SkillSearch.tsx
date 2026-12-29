import {useEffect, useRef, useState} from 'react';
import {Grid} from '@astryxdesign/core/Grid';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Token} from '@astryxdesign/core/Token';
import {HoverCard} from '@astryxdesign/core/HoverCard';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Divider} from '@astryxdesign/core/Divider';
import {ToggleButton, ToggleButtonGroup} from '@astryxdesign/core/ToggleButton';
import {learnEndpoint, links} from './content';
import {SendSkill, SkillRoute} from './scenes';
import {lookup, popular, skills, stories, type Hit, type Skill} from './skills';

const parts = ['Situation', 'Task', 'Action', 'Result'];

function Story({id}: {id: string}) {
  const {where, star} = stories[id];
  return (
    <VStack gap={4}>
      <Text color="secondary">{where}</Text>
      <Grid columns={{minWidth: 260, max: 2}} gap={5}>
        {star.map((text, i) => (
          <VStack key={parts[i]} gap={1}>
            <Text weight="bold" color={i === 3 ? 'accent' : 'primary'}>{parts[i]}</Text>
            <Text weight={i === 3 ? 'medium' : undefined}>{text}</Text>
          </VStack>
        ))}
      </Grid>
    </VStack>
  );
}

function Have({skill}: {skill: Skill}) {
  const [story, setStory] = useState(skill.story);
  const all = [skill.story, ...(skill.also ?? [])];
  return (
    <VStack gap={6}>
      <VStack gap={2}>
        <Text weight="semibold" color="accent">{skill.level}</Text>
        <Heading level={3} type="display-3">{skill.headline}</Heading>
      </VStack>
      {all.length > 1 && (
        <ToggleButtonGroup label={`Stories about ${skill.name}`} value={story} onChange={v => typeof v === 'string' && setStory(v)} style={{flexWrap: 'wrap'}}>
          {all.map(s => <ToggleButton key={s} value={s} label={stories[s].title} />)}
        </ToggleButtonGroup>
      )}
      <Story key={story} id={story} />
    </VStack>
  );
}

type Reply = {ok: boolean; known?: boolean; demo?: boolean; again?: boolean};
// Remembers what this browser already sent, so one person counts once per skill.
const sentBefore = (key: string) => { try { return !!localStorage.getItem(`sent:${key}`); } catch { return false; } };
const remember = (key: string) => { try { localStorage.setItem(`sent:${key}`, '1'); } catch { /* private window: fine */ } };
// One request per skill per visit, however often it is looked at.
const asked = new Map<string, Promise<Reply>>();
const send = (skill: string) => {
  const key = skill.toLowerCase();
  if (!asked.has(key)) {
    const again = sentBefore(key);
    asked.set(key, fetch(learnEndpoint, {method: 'POST', headers: {'Content-Type': 'text/plain'}, body: JSON.stringify({skill, again})})
      .then(async r => {
        const reply: Reply = r.ok ? await r.json() : {ok: false};
        if (reply.ok && !reply.demo) remember(key);
        return {...reply, again};
      }).catch(() => ({ok: false})));
  }
  return asked.get(key)!;
};

const HowItWorks = ({name}: {name: string}) => (
  <VStack gap={3} style={{width: 'min(22rem, 80vw)'}}>
    <Text weight="semibold">How {name} reaches me</Text>
    <SkillRoute name={name} />
  </VStack>
);

// A skill I haven't used goes to my list by itself. It says "added" only once the list confirms it.
function NewSkill({name}: {name: string}) {
  const [reply, setReply] = useState<Reply>();
  useEffect(() => { let on = true; send(name).then(r => on && setReply(r)); return () => { on = false; }; }, [name]);
  return (
    <VStack gap={4}>
      <Heading level={3} type="display-3">
        Amazing, you found a skill I can learn{'\u00a0'}
        <HoverCard label="How this works" placement="below" delay={100} hasHoverIndication={false} content={<HowItWorks name={name} />}>
          <IconButton label="How this works" icon={<Icon icon="info" />} variant="secondary" size="sm" style={{verticalAlign: 'middle'}} />
        </HoverCard>
      </Heading>
      <Text type="large">I haven’t worked with {name} yet. I’m curious by nature and always happy to learn something new.</Text>
      <SendSkill name={name} sent={!!reply?.ok} />
      <VStack gap={1}>
        <Text type="large" weight="medium">
          {!reply ? `Sending ${name} to my to-learn list…`
            : !reply.ok ? 'My list didn’t answer this time, so this one wasn’t saved.'
            : reply.known && reply.again ? `${name} is on my to-learn list. Thank you for contributing to my growth.`
            : reply.known ? `${name} is already on my to-learn list, so you’re not the first to ask. Thank you for the nudge.`
            : `I’ve added ${name} to my to-learn list. Thank you for contributing to my growth.`}
        </Text>
        {reply?.demo && <Text type="supporting" color="secondary">Local preview: nothing was really sent.</Text>}
      </VStack>
    </VStack>
  );
}

function Result({hit}: {hit: Hit}) {
  if (hit.kind === 'have') return <Have key={hit.skill.name} skill={hit.skill} />;
  if (hit.kind === 'ask') return (
    <VStack gap={4}>
      <Heading level={3} type="display-3">That one is better answered in person</Heading>
      <Text type="large">Email me and I’ll give you a straight answer.</Text>
      <HStack><Button label="Email me" variant="primary" size="lg" href={links.email} /></HStack>
    </VStack>
  );
  if (hit.kind === 'new') return <NewSkill key={hit.name} name={hit.name} />;
  const {skill} = hit, base = skills.find(s => s.name === skill.base)!;
  return (
    <VStack gap={6}>
      <VStack gap={2}>
        <Text weight="semibold" color="accent">Close to something I know</Text>
        <Heading level={3} type="display-3">{`I’m new to ${skill.name}, with a head start from ${base.name}`}</Heading>
      </VStack>
      <Grid columns={{minWidth: 260, max: 2}} gap={5}>
        <VStack gap={1}><Text weight="bold">What carries over</Text><Text>{skill.bridge}</Text></VStack>
        <VStack gap={1}><Text weight="bold">What I’d learn first</Text><Text>{`${skill.next[0].toUpperCase()}${skill.next.slice(1)}. I learn quickly, and I won’t disappoint you.`}</Text></VStack>
      </Grid>
      <Divider />
      <VStack gap={3}>
        <Text type="large" weight="semibold">{base.headline}</Text>
        <Story id={base.story} />
      </VStack>
    </VStack>
  );
}

const title = (h: Hit) => ('skill' in h ? h.skill.name : h.name);

export function SkillSearch({asked: query, setAsked}: {asked: string; setAsked: (v: string) => void}) {
  const [text, setText] = useState(query);
  const [pick, setPick] = useState('0');
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { setText(query); setPick('0'); }, [query]);
  const hits = lookup(query);
  const hit = hits[Number(pick)] ?? hits[0];
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const run = box.current?.animate([{opacity: 0, transform: 'translateY(10px)'}, {opacity: 1, transform: 'none'}], {duration: 350, easing: 'ease-out'});
    return () => run?.cancel();
  }, [query, pick]);
  const go = () => setAsked(text.trim());
  return (
    <Grid className="answers" columns={{minWidth: 320, max: 2}} gap={10} style={{alignItems: 'start'}}>
      <VStack gap={6}>
        <HStack gap={2} align="end">
          <TextInput label="Skill, tool or keyword" value={text} onChange={setText} onEnter={go} size="lg" width="100%" enterKeyHint="search" autoCapitalize="off" autoComplete="off" hasClear description="One keyword, or several separated by commas" />
          <Button label="Show me" variant="primary" size="lg" onClick={go} style={{flexShrink: 0}} />
        </HStack>
        <VStack gap={3}>
          <Text weight="semibold">Often asked for</Text>
          <HStack gap={2} wrap="wrap">{popular.map(p => <Token key={p} label={p} size="lg" onClick={() => setAsked(p)} />)}</HStack>
        </VStack>
        <Text type="supporting" color="secondary">Answers I wrote from my own work. If you name a skill I don’t know, just its name is sent to my to-learn list.</Text>
      </VStack>
      <VStack id="skill-answer" gap={5} style={{scrollMarginTop: 'calc(var(--spacing-10) * 2)'}} aria-live="polite">
        {hits.length > 1 && (
          <ToggleButtonGroup label="Skills found" value={String(hits.indexOf(hit))} onChange={v => typeof v === 'string' && setPick(v)} style={{flexWrap: 'wrap'}}>
            {hits.map((h, i) => <ToggleButton key={title(h)} value={String(i)} label={title(h)} />)}
          </ToggleButtonGroup>
        )}
        <VStack ref={box}>
          {hit ? <Result hit={hit} /> : <Text type="large">{query.trim() ? 'I couldn’t find a skill in that. Try one keyword, like React or AWS.' : 'Type a skill to see how I’ve used it.'}</Text>}
        </VStack>
      </VStack>
    </Grid>
  );
}

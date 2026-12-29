import {useEffect, useRef} from 'react';
import {VStack} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {List, ListItem} from '@astryxdesign/core/List';
import {answers, type Answer} from './content';
import {Me} from './Me';

function Reply({a}: {a: Answer}) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const runs = [...(box.current?.children ?? [])].map((el, i) =>
      el.animate([{opacity: 0, transform: 'translateY(10px)'}, {opacity: 1, transform: 'none'}], {duration: 420, delay: 120 + i * 180, easing: 'ease-out', fill: 'backwards'}));
    return () => runs.forEach(r => r.cancel());
  }, []);
  return (
    <VStack gap={4} ref={box}>
      <VStack gap={1}>
        <Heading level={3}>{a.question}</Heading>
        <Text color="secondary">{a.where}</Text>
      </VStack>
      {a.parts.map(([name, text]) => (
        <VStack key={name} gap={0.5} className="part">
          <Text weight="bold" color={name === 'Result' ? 'accent' : 'primary'}>{name}</Text>
          <Text>{text}</Text>
        </VStack>
      ))}
      {a.link && <Link href={a.link.href} hasUnderline>{a.link.label}</Link>}
    </VStack>
  );
}

export function Interview({ask, setAsk}: {ask: string; setAsk: (v: string) => void}) {
  const a = answers.find(x => x.id === ask)!;
  return (
    <VStack className="room">
      <VStack className="room-card room-questions" gap={3} padding={4}>
        <List aria-label="Interview questions" hasDividers>
          {answers.map(x => <ListItem key={x.id} label={x.question} description={x.where} isSelected={x.id === ask} onClick={() => setAsk(x.id)} />)}
        </List>
      </VStack>
      <VStack className="room-me" align="center">
        <Me label="Anchal Kakadia" />
      </VStack>
      <VStack id="answer" className="room-card room-answer" gap={3} padding={6}><Reply key={ask} a={a} /></VStack>
    </VStack>
  );
}

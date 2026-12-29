import {useState} from 'react';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import {ToggleButton, ToggleButtonGroup} from '@astryxdesign/core/ToggleButton';
import {hello, hobbies, type Hobby} from './content';
import {Me} from './Me';

// The top of the page: I introduce myself.
export function Hello() {
  return (
    <VStack className="hello" gap={3} align="center">
      <VStack className="bubble" padding={4}><Text type="large" weight="medium" justify="center">{hello}</Text></VStack>
      <Me label="Anchal Kakadia, smiling, in glasses" />
    </VStack>
  );
}

export function Beyond() {
  const [hobby, setHobby] = useState<Hobby>('Cook');
  return (
    <VStack className="beyond" gap={4} align="center">
      <Me key={hobby} hobby={hobby} label={`Anchal, with a badge for: ${hobby}`} />
      <ToggleButtonGroup label="Things I do after work" value={hobby} onChange={v => typeof v === 'string' && setHobby(v as Hobby)}>
        {hobbies.map(([name]) => <ToggleButton key={name} value={name} label={name} size="sm" />)}
      </ToggleButtonGroup>
      <HStack justify="center"><Text type="large" weight="medium" justify="center" aria-live="polite">{hobbies.find(h => h[0] === hobby)![1]}</Text></HStack>
    </VStack>
  );
}

import {useState, type CSSProperties} from 'react';
import {Section} from '@astryxdesign/core/Section';
import {Grid} from '@astryxdesign/core/Grid';
import {HStack, Layout, LayoutContent, VStack} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Token} from '@astryxdesign/core/Token';
import {Divider} from '@astryxdesign/core/Divider';
import {Theme} from '@astryxdesign/core/theme';
import {anchalTheme} from './themes/anchal.js';
import {early, worlds, type World} from './content';
import {BoardDemo, KitchenDemo, OrdersDemo, PackingDemo, VoiceDemo} from './demos';

type Actions = {ask: (skill: string) => void};
const demos = {farm: PackingDemo, deals: BoardDemo, kitchen: KitchenDemo, voice: VoiceDemo, orders: OrdersDemo};

// Every world recolors the same Astryx tokens, so components inside follow along.
const paint = (ground: string, text: string, soft: string, accent: string, onAccent: string, wash: string) => ({
  '--color-background-surface': ground, '--color-background-body': ground, '--color-background-muted': wash, '--color-neutral': wash,
  '--color-text-primary': text, '--color-text-secondary': soft, '--color-text-accent': accent,
  '--color-accent': accent, '--color-on-accent': onAccent, '--color-border': wash,
  backgroundColor: ground, color: text,
}) as CSSProperties;
const paints: Record<World['id'], CSSProperties> = {
  farm: paint('#fbe3cf', '#3a1710', '#6f4334', '#a13d16', '#ffffff', '#f1cdb1'),
  deals: paint('#0f3029', '#ffffff', '#b9d3ca', '#f0c35a', '#0f3029', '#28554a'),
  kitchen: paint('#e0f1ea', '#12302a', '#3f5d55', '#b3321f', '#ffffff', '#c3dfd4'),
  voice: paint('#14233f', '#ffffff', '#b6c6e2', '#8cc8ff', '#14233f', '#2c456f'),
  orders: paint('#ffe08a', '#3a2a05', '#65500f', '#8a4300', '#ffffff', '#f3c955'),
};
const dark: World['id'][] = ['deals', 'voice'];
// On the dark worlds, group headings in the full story get their own color, apart from the white text and the accent.
const groupColor: Partial<Record<World['id'], string>> = {deals: '#7fe3c4', voice: '#ffc48a'};

function Stage({world}: {world: World}) {
  const Demo = demos[world.id];
  return (
    <VStack gap={3}>
      <Demo />
      {world.id === 'farm' && <Text type="supporting" color="secondary">The demos on this page are my own small re-creations, with made-up data.</Text>}
    </VStack>
  );
}

const Intro = ({world}: {world: World}) => (
  <>
    <VStack gap={2}>
      <Heading level={3} type="display-2">{world.title}</Heading>
      <Text type="large" weight="semibold">{world.place}</Text>
      <Text color="secondary">{world.role}</Text>
    </VStack>
    <Text type="large">{world.story}</Text>
  </>
);

const Details = ({world}: {world: World}) => (
  <VStack className="world-did" gap={4}>
    <Heading level={4}>What I did</Heading>
    {world.did.map(([what, how]) => (
      <VStack key={what} gap={3}>
        <Divider />
        <VStack gap={0.5}>
          <Text type="large" weight="semibold">{what}</Text>
          <Text>{how}</Text>
        </VStack>
      </VStack>
    ))}
  </VStack>
);

// Everything I worked on in one role, grouped, over the page.
function FullStory({world, isPrimary}: {world: World; isPrimary?: boolean}) {
  const [isOpen, setOpen] = useState(false);
  return (
    <>
      <Button label="Read the full story" variant={isPrimary ? 'primary' : 'secondary'} onClick={() => setOpen(true)} />
      <Dialog isOpen={isOpen} onOpenChange={setOpen} width="min(68rem, 94vw)" maxHeight="72dvh">
        <Layout
          header={<DialogHeader title={world.place} subtitle={world.role} onOpenChange={setOpen} hasDivider />}
          content={
            <LayoutContent padding={6}>
              <VStack gap={6}>
                {world.full.map(g => (
                  <VStack key={g.group} gap={4}>
                    <Heading level={3} style={{color: groupColor[world.id]}}>{g.group}</Heading>
                    <Grid columns={{minWidth: 280, max: 2}} gap={5}>
                      {g.points.map(([what, how]) => (
                        <VStack key={what} gap={0.5}>
                          <Text weight="bold" color="accent">{what}</Text>
                          <Text>{how}</Text>
                        </VStack>
                      ))}
                    </Grid>
                  </VStack>
                ))}
              </VStack>
            </LayoutContent>
          }
        />
      </Dialog>
    </>
  );
}

const Stack = ({world, ask}: {world: World; ask: Actions['ask']}) => (
  <VStack className="world-stack" gap={2}>
    <Text weight="semibold">Built with</Text>
    <HStack gap={2} wrap="wrap">{world.stack.map(s => <Token key={s} label={s} size="lg" onClick={() => ask(s)} description={`See how I’ve used ${s}`} />)}</HStack>
  </VStack>
);

const shade = (world: World, band: React.ReactNode) =>
  dark.includes(world.id) ? <Theme key={world.id} theme={anchalTheme} mode="dark">{band}</Theme> : band;

// The layouts live in fit.css: side by side on large screens, stacked on small ones.
export function Worlds({ask}: Actions) {
  return (
    <>
      {worlds.map(w => shade(w, (
        <Section key={w.id} id={w.id} className="screen" paddingInline={5} paddingBlock={10} style={paints[w.id]}>
          <VStack className="fit world">
            <VStack className="world-intro" gap={5}>
              <Intro world={w} />
              {w.fact && (
                <VStack gap={0}>
                  <Text type="display-2" color="accent" weight="semibold" hasTabularNumbers>{w.fact[0]}</Text>
                  <Text>{w.fact[1]}</Text>
                </VStack>
              )}
              <HStack gap={3} wrap="wrap">
                <FullStory world={w} isPrimary />
                {w.link && <Button label={w.link.label} href={w.link.href} />}
              </HStack>
            </VStack>
            <VStack className="world-scene"><Stage world={w} /></VStack>
            <Details world={w} />
            <Stack world={w} ask={ask} />
          </VStack>
        </Section>
      )))}
      <Grid columns={{minWidth: 340, max: 2}} gap={0}>
        {early.map(w => shade(w, (
          <Section key={w.id} id={w.id} className="screen" paddingInline={5} paddingBlock={10} style={paints[w.id]}>
            <VStack className="fit world world-half">
              <VStack className="world-intro" gap={5}><Intro world={w} /><HStack><FullStory world={w} /></HStack></VStack>
              <VStack className="world-scene"><Stage world={w} /></VStack>
              <Details world={w} />
              <Stack world={w} ask={ask} />
            </VStack>
          </Section>
        )))}
      </Grid>
    </>
  );
}

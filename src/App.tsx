import {useState, type CSSProperties, type ReactNode} from 'react';
import {AppShell} from '@astryxdesign/core/AppShell';
import {TopNav, TopNavHeading, TopNavItem} from '@astryxdesign/core/TopNav';
import {Section} from '@astryxdesign/core/Section';
import {Grid} from '@astryxdesign/core/Grid';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Blockquote} from '@astryxdesign/core/Blockquote';
import {Theme} from '@astryxdesign/core/theme';
import {anchalTheme} from './themes/anchal.js';
import {Timeline} from './Timeline';
import {Interview} from './Interview';
import {Worlds} from './Worlds';
import {SkillSearch} from './SkillSearch';
import {Beyond, Hello} from './Hello';
import {links, traits} from './content';

const inner = {width: '100%', maxWidth: '74rem', marginInline: 'auto'} as const;

function Band({id, variant = 'section', paint, children}: {id: string; variant?: 'section' | 'muted'; paint?: CSSProperties; children: ReactNode}) {
  return (
    <Section id={id} variant={variant} className="screen" style={paint} paddingInline={5} paddingBlock={10}>
      <VStack gap={8} className="fit" style={inner}>{children}</VStack>
    </Section>
  );
}
const Night = ({children}: {children: ReactNode}) => <Theme theme={anchalTheme} mode="dark">{children}</Theme>;

const stacked = () => innerWidth < 760;
const goTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});

export default function App() {
  const [ask, setAsk] = useState('cache');
  const [skill, setSkill] = useState('React');
  const askSkill = (name: string) => {
    setSkill(name);
    setTimeout(() => goTo(stacked() ? 'skill-answer' : 'skills'), 60);
  };
  const pick = (id: string) => {
    setAsk(id);
    // On a phone the answer sits below the question list, so bring it into view.
    if (stacked()) setTimeout(() => goTo('answer'), 60);
  };
  return (
    <AppShell
      height="auto"
      variant="surface"
      topNav={
        <TopNav
          heading={<TopNavHeading heading="Anchal Kakadia" headingHref="#top" />}
          endContent={<Button label="Résumé" variant="primary" href={links.resume} />}>
          <TopNavItem label="Work" href="#farm" />
          <TopNavItem label="Skills" href="#skills" />
          <TopNavItem label="Interview me" href="#interview" />
          <TopNavItem label="About" href="#about" />
          <TopNavItem label="Contact" href="#contact" />
        </TopNav>
      }>
      <Night>
        <Band id="top">
          <Grid className="hero" columns={{minWidth: 300, max: 2}} gap={8} align="center">
            <VStack gap={5}>
              <Heading level={1} type="display-1">I build software for people with their hands full</Heading>
              <Text type="large" color="secondary">I’m a full-stack software engineer working at NC State’s EnBiSys Lab and at Vitelis. I build the screen, the service behind it and the data underneath, and use AI where it helps.</Text>
              <HStack gap={3} wrap="wrap">
                <Button label="See my work" variant="primary" size="lg" href="#farm" />
                <Button label="Interview me" size="lg" href="#interview" />
              </HStack>
            </VStack>
            <Hello />
          </Grid>
          <Timeline />
        </Band>
      </Night>

      <Worlds ask={askSkill} />

      <Band id="skills">
        <VStack gap={3}>
          <Heading level={2} type="display-2">Name a skill</Heading>
          <Text type="large" color="secondary">Type what you’re hiring for. I’ll show you how I’ve used it, or how I’d get there.</Text>
        </VStack>
        <SkillSearch asked={skill} setAsked={v => { setSkill(v); if (stacked()) setTimeout(() => goTo('skill-answer'), 60); }} />
      </Band>

      <Band id="interview">
        <VStack gap={3}>
          <Heading level={2} type="display-2">Interview me</Heading>
          <Text type="large" color="secondary">Pick a question to read my answer.</Text>
        </VStack>
        <Interview ask={ask} setAsk={pick} />
      </Band>

      <Band id="about" paint={{'--color-background-surface': '#ffe6de', '--color-border': '#eebfb1'} as CSSProperties}>
        <VStack gap={3}>
          <Heading level={2} type="display-2">At work, and after it</Heading>
          <Text type="large" color="secondary">What people I’ve worked with say about me, and what I do once the laptop closes.</Text>
        </VStack>
        <Grid className="about" columns={{minWidth: 300, max: 2}} gap={10} align="center">
          <VStack gap={6}>
            {traits.map(t => (
              <VStack key={t.trait} gap={2}>
                <Heading level={3}>{t.trait}</Heading>
                <Blockquote cite={t.by}><Text>{t.text}</Text></Blockquote>
              </VStack>
            ))}
            <Text type="supporting" color="secondary">Excerpts from my <Link href={links.linkedin} hasUnderline type="supporting">LinkedIn recommendations</Link>, February and December 2026.</Text>
          </VStack>
          <Beyond />
        </Grid>
      </Band>

      <Night>
        <Band id="contact">
          <Grid className="contact" columns={{minWidth: 300, max: 2}} gap={10} align="center">
            <img src="anchal.jpg" alt="Anchal Kakadia" width={600} height={660} style={{display: 'block', width: '100%', maxWidth: '24rem', height: 'auto', marginInline: 'auto', borderRadius: 'var(--radius-page)'}} />
            <VStack gap={6}>
              <VStack gap={3}>
                <Heading level={2} type="display-1">Ask me about the work, or a game of pickleball</Heading>
              </VStack>
              <HStack gap={3} wrap="wrap">
                <Button label="kakadiaanchal8@gmail.com" variant="primary" size="lg" href={links.email} />
                <Button label="LinkedIn" size="lg" href={links.linkedin} />
                <Button label="GitHub" size="lg" href={links.github} />
              </HStack>
            </VStack>
          </Grid>
        </Band>
      </Night>
    </AppShell>
  );
}

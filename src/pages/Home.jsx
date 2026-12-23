import { useState } from 'react';
import '../styles/portfolio.css';
import { MARQUEE, NAV_LINKS, PATH, PROFILE, PROJECTS, STACK, STATS, WHY } from '../components/data';
import { Btn, Cursor, CopyEmail, HeroField, Nav, ProjectCard, ReadyCtx, Reveal, Split, Stat, Timeline, useReadyState } from '../components/components';
import HireModal from '../modals/hiremodal';
 
/**
 * <Home /> — drop it anywhere. If it is wrapped in <TobiCodesLoader>, its animations
 * start when the loader finishes (the "tobicodes:ready" event); otherwise they start immediately.
 */
export default function Home() {
  const ready = useReadyState();
  const [hireOpen, setHireOpen] = useState(false);
  return (
    <ReadyCtx.Provider value={ready}>
      <div className="pf" id="top">
        <Cursor />
        <Nav name={PROFILE.name} links={NAV_LINKS} onHireClick={() => setHireOpen(true)} />
        <HireModal isOpen={hireOpen} onClose={() => setHireOpen(false)} />
 
        <section className="hero">
          <HeroField />
          <div className="hin">
            <Reveal as="p" className="pf-badge"><i />Available now — open to full-stack &amp; backend roles</Reveal>
            <Split as="h1" text="I build fast, reliable web apps that ship." />
            <Reveal as="p" className="sub" delay={0.5}>
              Full-stack developer working in <b>Node, PHP, React &amp; Laravel</b>. I turn messy requirements into clean, working products — and keep you updated while I do it.
            </Reveal>
            <Reveal className="cta" delay={0.65}>
              <Btn variant="pri" onClick={() => setHireOpen(true)}>Hire me →</Btn>
              <Btn href="#work">See my work</Btn>
              <Btn variant="ghost" href={PROFILE.cv}>Download CV</Btn>
            </Reveal>
          </div>
          <div className="scroll">SCROLL</div>
        </section>
 
        <div className="marq" aria-hidden="true">
          <div className="mt">{Array(4).fill(MARQUEE).flat().map((t, i) => <span key={i}>{t} •</span>)}</div>
        </div>
 
        <section className="stats">
          {STATS.map((s, i) => <Stat key={s.label} {...s} delay={i * 0.1} />)}
        </section>
 
        <section>
          <Reveal as="p" className="eyebrow">WHY HIRE ME</Reveal>
          <Split className="h2" text="Less hand-holding. More shipped." />
          <div className="why">
            {WHY.map(([h, p], i) => <Reveal key={h} delay={i * 0.1}><h3>{h}</h3><p>{p}</p></Reveal>)}
          </div>
        </section>
 
        <section id="work">
          <Reveal as="p" className="eyebrow">SELECTED WORK</Reveal>
          <Split className="h2" text="Things I’ve built." />
          <div className="cards">{PROJECTS.map(p => <ProjectCard key={p.no} p={p} />)}</div>
        </section>
 
        <section id="skills">
          <Reveal as="p" className="eyebrow">STACK</Reveal>
          <Split className="h2" text="Tools I reach for." />
          <div className="grp">
            {STACK.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.1}>
                <h3>{g.title}</h3>
                <ul>{g.items.map(([n, l]) => <li key={n}>{n} <small>{l}</small></li>)}</ul>
              </Reveal>
            ))}
          </div>
        </section>
 
        <section id="path">
          <Reveal as="p" className="eyebrow">PATH</Reveal>
          <Split className="h2" text="Where I’ve been, where I’m going." />
          <Timeline items={PATH} />
        </section>
 
        <section className="ct" id="contact">
          <Reveal as="p" className="eyebrow">CONTACT</Reveal>
          <Split text="Let’s build something great." />
          <CopyEmail email={PROFILE.email} />
          <Reveal className="soc">{PROFILE.socials.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</Reveal>
        </section>
 
        <footer>
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>Designed &amp; built by Tobi</span>
        </footer>
      </div>
    </ReadyCtx.Provider>
  );
}
 
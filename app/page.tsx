import Link from "next/link";
import Image from "next/image";
import ParticleScene from "./components/ParticleScene";
import PortraitParticles from "./components/PortraitParticles";
import DraggableSkillMap from "./components/DraggableSkillMap";
import { projects } from "./data/projects";

function Header({ active }: { active?: string }) {
  return (
    <header className="screen-header">
      <a className="screen-logo" href="#top">FUMINA ARAI</a>
      <nav aria-label="Main navigation">
        {[["works", "WORKS"], ["about", "ABOUT"], ["skills", "SKILLS"], ["contact", "CONTACT"]].map(([id, label]) => (
          <a className={active === id ? "active" : ""} href={`#${id}`} key={id}>{label}</a>
        ))}
      </nav>
    </header>
  );
}

function Explore({ href }: { href: string }) {
  return <a className="explore" href={href}><i /><span>SCROLL TO EXPLORE</span><i /></a>;
}

export default function Home() {
  return (
    <main>
      <section className="screen hero-screen" id="top">
        <ParticleScene variant="cloud" className="hero-particles" />
        <Header />
        <div className="hero-copy"><p>PORTFOLIO / 2026</p><h1>FUMINA<br />ARAI</h1><span>SOFTWARE ENGINEER<br />CREATIVE DEVELOPER</span></div>
        <Explore href="#works" />
      </section>

      <section className="screen works-screen" id="works">
        <Header active="works" />
        <div className="screen-copy"><h2>WORKS</h2><p>これまでに取り組んだプロジェクトの一部です。<br />興味のあるプロジェクトをご覧ください。</p></div>
        <div className="works-index" aria-hidden="true"><b>01</b><i /><span>02</span><i /><span>03</span><i /></div>
        <div className="work-cards">
          {projects.map((project) => (
            <Link className={`work-card ${project.tone}`} href={`/works/${project.slug}`} key={project.slug}>
              <div className="card-art">
                <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 640px) 100vw, 30vw" />
                <span>{project.number}</span>
              </div>
              <div className="card-body"><h3>{project.title.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</h3><p>{project.description}</p><div>{project.tags.map((tag) => <small key={tag}>{tag}</small>)}</div></div>
            </Link>
          ))}
        </div>
        <Explore href="#about" />
        <Link className="view-link" href="/works">VIEW ALL PROJECTS <b>→</b></Link>
      </section>

      <section className="screen about-screen" id="about">
        <Header active="about" />
        <div className="screen-copy about-copy"><h2>ABOUT</h2><h3>私について。</h3><p>ソフトウェアエンジニアとして、<br />バックエンドからインフラまで幅広く開発しています。<br />技術の力で、複雑な課題をシンプルにし、<br />価値のあるプロダクトを生み出すことが好きです。</p>
          <dl><div><dt>NAME</dt><dd>FUMINA ARAI</dd></div><div><dt>ROLE</dt><dd>SOFTWARE ENGINEER</dd></div><div><dt>EXPERIENCE</dt><dd>5+ YEARS</dd></div><div><dt>BASED IN</dt><dd>JAPAN</dd></div><div><dt>INTERESTS</dt><dd>GUITAR / MATH </dd></div></dl>
        </div>
        <PortraitParticles />
        <Explore href="#skills" />
      </section>

      <section className="screen skills-screen" id="skills">
        <Header active="skills" />
        <div className="screen-copy"><h2>SKILLS</h2><p>バックエンドを軸に、設計・データベース・<br />フロントエンド・インフラまで一貫して対応します。</p></div>
        <DraggableSkillMap />
        <Explore href="#contact" /><a className="view-link" href="#contact">VIEW ALL SKILLS <b>→</b></a>
      </section>

      <section className="screen contact-screen" id="contact">
        <Header active="contact" />
        <div className="screen-copy contact-copy"><h2>CONTACT</h2><p>お仕事のご依頼やご相談は、<br />お気軽にご連絡ください。</p>
          <div className="contact-list"><a href="https://mail.google.com/mail/?view=cm&fs=1&to=kyuuka1228%40gmail.com" target="_blank" rel="noreferrer"><b>✉</b><span>EMAIL<small>kyuuka1228@gmail.com</small></span></a><a href="https://github.com/kyubey1228" target="_blank" rel="noreferrer"><b>◉</b><span>GITHUB<small>github.com/kyubey1228</small></span></a><a href="https://x.com/kyuuka1228" target="_blank" rel="noreferrer"><b>𝕏</b><span>X (TWITTER)<small>@kyuuka1228</small></span></a></div>
        </div>
        <ParticleScene variant="ring" className="contact-particles" />
        <p className="contact-message">LET&apos;S BUILD<br />SOMETHING<br />AMAZING.</p>
        <Explore href="#top" />
      </section>
    </main>
  );
}

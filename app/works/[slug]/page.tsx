import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "../../data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function WorkDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  return (
    <main className="work-detail">
      <header className="detail-header">
        <Link href="/#top">FUMINA ARAI</Link>
        <Link href="/#works">← ALL WORKS</Link>
      </header>

      <section className="detail-hero">
        <p>{project.number} / SELECTED WORK</p>
        <h1>{project.title.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</h1>
        <div className="detail-meta">
          <div><span>PERIOD</span><p>{project.period}</p></div>
          <div><span>ROLE</span><p>{project.role}</p></div>
          <div><span>TEAM</span><p>{project.team}</p></div>
        </div>
      </section>

      <div className={`detail-visual ${project.tone}`}>
        <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 640px) 100vw, 88vw" priority />
        <i aria-hidden="true" />
      </div>

      <section className="detail-content">
        <article><p>01 / CHALLENGE</p><h2>課題</h2><div>{project.challenge}</div></article>
        <article><p>02 / APPROACH</p><h2>設計と実装</h2><div>{project.solution}</div></article>
        <article><p>03 / OUTCOME</p><h2>成果</h2><div>{project.outcome}</div></article>
        <article><p>04 / RESPONSIBILITIES</p><h2>担当範囲</h2><ul>{project.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></article>
      </section>

      <div className="detail-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      <footer className="detail-footer"><Link href="/#works">← WORKSへ戻る</Link><Link href="/#contact">CONTACT →</Link></footer>
    </main>
  );
}

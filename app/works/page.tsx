import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "../data/projects";

export const metadata: Metadata = {
  title: "Works | Fumina Arai",
  description: "Fumina Araiがこれまでに取り組んだプロジェクトの一覧です。",
};

export default function WorksPage() {
  return (
    <main className="works-list-page">
      <header className="detail-header">
        <Link href="/#top">FUMINA ARAI</Link>
        <Link href="/#works">← PORTFOLIO</Link>
      </header>

      <section className="works-list-intro">
        <p>SELECTED WORKS / {String(projects.length).padStart(2, "0")}</p>
        <h1>ALL<br />PROJECTS</h1>
        <div>これまでに取り組んだプロジェクトの一部です。<br />各プロジェクトから、課題・実装・成果をご覧いただけます。</div>
      </section>

      <section className="works-list" aria-label="プロジェクト一覧">
        {projects.map((project) => (
          <Link className="works-list-card" href={`/works/${project.slug}`} key={project.slug}>
            <div className="works-list-image">
              <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 700px) 100vw, 42vw" />
              <span>{project.number}</span>
            </div>
            <div className="works-list-info">
              <p>{project.period}</p>
              <h2>{project.title.replace("\n", " ")}</h2>
              <div>{project.description}</div>
              <ul>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              <span>VIEW PROJECT ↗</span>
            </div>
          </Link>
        ))}
      </section>

      <footer className="detail-footer">
        <Link href="/#works">← PORTFOLIOへ戻る</Link>
        <Link href="/#contact">CONTACT →</Link>
      </footer>
    </main>
  );
}

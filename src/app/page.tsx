"use client";

import { useRef } from "react";
import { SOCIAL_LINKS as links } from "@/constants/site";
import "./portfolio.css";

const stack = ["React", "Next.js", "TypeScript", "React Native", "Docker", "Supabase", "Frappe", "GitHub Actions"];
const areas = [
  ["Web", "ERP dashboards and workflows", "M3 5h18v12H3z M1 20h22"],
  ["Mobile", "Cross-platform apps", "M6 2h12v20H6z M11 19h2"],
  ["DevOps", "Automated deployments", "M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5"],
];
const steps = [["Design", "Map user flows"], ["Build", "Build components"], ["Deploy", "Automate releases"]];

export default function HomePage() {
  const resume = useRef<HTMLDialogElement>(null);
  return (
    <main className="portfolio">
      <header>
        <p>Software Developer</p>
        <h1>Jayakrishnan P.V.</h1>
        <em>From code to cloud.</em>
        <button onClick={() => resume.current?.showModal()}>View résumé ↗</button>
      </header>
      <section className="tools">
        <h2>Tech stack</h2>
        <ul>{stack.map((name, i) => (
          <li key={name}><span aria-hidden style={{ backgroundPositionX: i * 100 / 7 + "%" }} />{name}</li>
        ))}</ul>
      </section>
      <section className="experience">
        <h2>Experience</h2>
        <ul>{areas.map(([name, detail, path]) => (
          <li key={name}>
            <svg aria-hidden width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d={path}/></svg>
            <strong>{name}</strong>{detail}
          </li>
        ))}</ul>
      </section>
      <section className="workflow">
        <h2>How I work</h2>
        <ol>{steps.map(([name, detail]) => (
          <li key={name}>
            <span aria-hidden style={{backgroundImage: "url(/" + name.toLowerCase() + ".webp)"}}/>
            <strong>{name}</strong>{detail}
          </li>
        ))}</ol>
      </section>
      <footer>
        <a href={links.email}>✉　Email me ↗</a>
        <a href={links.linkedin}>LinkedIn ↗</a>
        <a href={links.github}>GitHub ↗</a>
      </footer>
      <dialog ref={resume} aria-labelledby="resume-title">
        <h2 id="resume-title">Jayakrishnan P.V.</h2>
        <p>Software Developer</p>
        <a href={links.email}>{links.email.slice(7)}</a>
        <h3>Experience</h3>
        <p>I build ERP dashboards and workflows with React and Frappe, develop mobile apps with React Native and Expo, and automate deployments using Docker and GitHub Actions.</p>
        <h3>Tech stack</h3>
        <p>{stack.join(" · ")}</p>
        <div>
          <button onClick={() => window.print()}>Print / Save PDF</button>
          <button onClick={() => resume.current?.close()}>Close</button>
        </div>
      </dialog>
    </main>
  );
}

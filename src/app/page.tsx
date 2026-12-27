import { SOCIAL_LINKS as links } from "@/constants/site";
import Interactions from "./Interactions";
import "./portfolio.css";
const navigation = [["architecture","Stack"],["work","Work"],["process","Process"],["contact","Contact"]];
function NavigationLinks({ desktop = false }) {
  return <>{navigation.map(([id,label], i) => (
    <a key={id} href={"#"+id} data-magnetic={desktop ? "" : undefined}>
      {desktop ? `0${i+1} // ${id === "process" ? "PIPELINE" : label.toUpperCase()}` : label}
    </a>
  ))}</>;
}
export default function HomePage() {
  return (<>
  <div className="fixed top-0 left-0 right-0 h-[2px] bg-neutral-950 z-50">
    <div id="scroll-progress" className="h-full bg-sky-300 w-full scale-x-0 origin-left"></div>
  </div>
  <div className="fixed inset-0 noise-bg pointer-events-none z-40"></div>
  <div id="cursor-dot" className="custom-cursor fixed top-0 left-0 w-2 h-2 bg-sky-300 rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 mix-blend-difference"></div>
  <div id="cursor-ring" className="custom-cursor fixed top-0 left-0 w-9 h-9 border border-zinc-400/40 rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 transition-[width,height,border-color] duration-200"></div>
  <div role="status" id="copy-toast" className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-full bg-black/95 border border-sky-300/40 text-sky-300 font-mono text-xs flex items-center gap-2 shadow-2xl opacity-0 pointer-events-none translate-y-3 transition-all duration-300">
    <svg aria-hidden="true" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
    <span></span>
  </div>
<header className="site-nav">
  <nav aria-label="Main">
    <a className="brand" data-magnetic="" href="#top"><span className="animate-pulse" aria-hidden="true" />jk.dev<small>{"// jayakrishnan"}</small></a>
    <div className="nav-links"><NavigationLinks desktop /></div>
    <a className="nav-cta" data-magnetic="" href="#contact">INIT_PROJECT()</a>
    <details><summary>Menu</summary><div><NavigationLinks /></div></details>
  </nav>
</header>
<main id="top" className="grid-bg relative">
  <section className="hero">
    <h1><span className="line-mask"><span className="line-inner">Jayakrishnan P.V.</span></span></h1>
    <p className="role hero-fade">Full-stack Developer <span>&amp; DevOps Engineer</span></p>
    <p className="intro hero-fade">I build web and mobile apps, connect them to business systems and automate how they run in the cloud.</p>
    <div className="actions hero-fade">
      <a className="primary pill" href="#work" data-magnetic="">Explore Work <span aria-hidden="true">↘</span></a>
      <a className="pill" href={links.email+"?subject=R%C3%A9sum%C3%A9%20request"} data-magnetic="">Request Résumé</a>
    </div>
  </section>
    <div className="py-5 border-y border-white/[0.08] bg-black/90 overflow-hidden select-none">
      <div aria-hidden="true" id="marquee-track" className="flex whitespace-nowrap gap-12  text-xs tracking-widest  text-body w-max">
        <div className="flex items-center gap-12 shrink-0">
          <span>NEXT.JS / ASTRO</span><span className="text-sky-300">✦</span>
          <span>REACT NATIVE &amp; EXPO</span><span className="text-sky-300">✦</span>
          <span>FASTAPI &amp; NESTJS</span><span className="text-sky-300">✦</span>
          <span>FRAPPE &amp; ERPNEXT</span><span className="text-sky-300">✦</span>
          <span>DOCKER &amp; TRAEFIK</span><span className="text-sky-300">✦</span>
          <span>POSTGRESQL &amp; REDIS</span><span className="text-sky-300">✦</span>
          <span>LINUX HARDENING</span><span className="text-sky-300">✦</span>
        </div>
        <div className="flex items-center gap-12 shrink-0" aria-hidden="true">
          <span>NEXT.JS / ASTRO</span><span className="text-sky-300">✦</span>
          <span>REACT NATIVE &amp; EXPO</span><span className="text-sky-300">✦</span>
          <span>FASTAPI &amp; NESTJS</span><span className="text-sky-300">✦</span>
          <span>FRAPPE &amp; ERPNEXT</span><span className="text-sky-300">✦</span>
          <span>DOCKER &amp; TRAEFIK</span><span className="text-sky-300">✦</span>
          <span>POSTGRESQL &amp; REDIS</span><span className="text-sky-300">✦</span>
          <span>LINUX HARDENING</span><span className="text-sky-300">✦</span>
        </div>
      </div>
    </div>
<section id="architecture">
<h2>What I Build</h2>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="bento-card md:col-span-7 rounded-2xl p-7 md:p-8 flex flex-col justify-between min-h-[310px] reveal-card">
          <div className="flex items-start justify-between relative z-10">
            <div className="p-3 rounded-xl bg-black border border-white/10 text-sky-300">
              <svg aria-hidden="true" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path></svg>
            </div>
          </div>
          <div className="my-8 relative z-10">
            <h3 className="text-2xl font-medium mb-2.5 text-heading">Web and mobile apps</h3>
            <p className="text-sm text-body leading-relaxed max-w-lg">
              I build web interfaces and React Native apps, with shared components and tests for the flows people use most.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 font-mono text-[11px] text-zinc-300 relative z-10">
            <span className="px-2.5 py-1 rounded-md bg-black border border-white/[0.08]">Next.js / Astro</span>
            <span className="px-2.5 py-1 rounded-md bg-black border border-white/[0.08]">Expo / React Native</span>
            <span className="px-2.5 py-1 rounded-md bg-black border border-white/[0.08]">GSAP / Lenis</span>
            <span className="px-2.5 py-1 rounded-md bg-black border border-white/[0.08]">Maestro E2E</span>
          </div>
        </div>
        <div className="bento-card md:col-span-5 rounded-2xl p-7 md:p-8 flex flex-col justify-between min-h-[310px] reveal-card">
          <div className="flex items-start justify-between relative z-10">
            <div className="p-3 rounded-xl bg-black border border-white/10 text-sky-300">
              <svg aria-hidden="true" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"></rect><rect width="20" height="8" x="2" y="14" rx="2" ry="2"></rect><line x1="6" x2="6.01" y1="6" y2="6"></line><line x1="6" x2="6.01" y1="18" y2="18"></line></svg>
            </div>
          </div>
          <div className="my-6 relative z-10">
            <h3 className="text-2xl font-medium mb-2.5 text-heading">Cloud infrastructure</h3>
            <p className="text-sm text-body leading-relaxed">
              I configure Linux servers, package services in Docker and automate deployments with GitHub Actions.
            </p>
          </div>
<div className="flex flex-wrap gap-2 tags"><span>Docker</span><span>Traefik</span><span>GitHub Actions</span></div>
        </div>
        <div className="bento-card md:col-span-5 rounded-2xl p-7 md:p-8 flex flex-col justify-between min-h-[300px] reveal-card">
          <div className="flex items-start justify-between relative z-10">
            <div className="p-3 rounded-xl bg-black border border-white/10 text-sky-300">
              <svg aria-hidden="true" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"></rect><rect width="6" height="6" x="9" y="9" rx="1"></rect><path d="M15 2v2"></path><path d="M15 20v2"></path><path d="M2 15h2"></path><path d="M2 9h2"></path><path d="M20 15h2"></path><path d="M20 9h2"></path><path d="M9 2v2"></path><path d="M9 20v2"></path></svg>
            </div>
          </div>
          <div className="my-6 relative z-10">
            <h3 className="text-2xl font-medium mb-2.5 text-heading">APIs and data</h3>
            <p className="text-sm text-body leading-relaxed">
              I build APIs with FastAPI and NestJS, manage access in PostgreSQL and cache frequent queries with Redis.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 font-mono text-[11px] text-zinc-300 relative z-10">
            <span className="px-2.5 py-1 rounded-md bg-black border border-white/[0.08]">FastAPI / Python</span>
            <span className="px-2.5 py-1 rounded-md bg-black border border-white/[0.08]">NestJS / Node</span>
            <span className="px-2.5 py-1 rounded-md bg-black border border-white/[0.08]">PostgreSQL / Redis</span>
          </div>
        </div>
        <div className="bento-card md:col-span-7 rounded-2xl p-7 md:p-8 flex flex-col justify-between min-h-[300px] reveal-card">
          <div className="flex items-start justify-between relative z-10">
            <div className="p-3 rounded-xl bg-black border border-white/10 text-sky-300">
              <svg aria-hidden="true" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"></rect><path d="M7 11v4a2 2 0 0 0 2 2h4"></path><rect width="8" height="8" x="13" y="13" rx="2"></rect></svg>
            </div>
          </div>
          <div className="my-6 relative z-10">
            <h3 className="text-2xl font-medium mb-2.5 text-heading">ERP and payments</h3>
            <p className="text-sm text-body leading-relaxed max-w-lg">
              I connect ERPNext to payment providers so teams can batch invoices and reconcile ledger entries.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 font-mono text-[11px] text-zinc-300 relative z-10">
            <span className="px-2.5 py-1 rounded-md bg-black border border-white/[0.08]">Frappe / ERPNext</span>
            <span className="px-2.5 py-1 rounded-md bg-black border border-white/[0.08]">OAuth 2.0 / JWT</span>
            <span className="px-2.5 py-1 rounded-md bg-black border border-white/[0.08]">B2B Payment APIs</span>
            <span className="px-2.5 py-1 rounded-md bg-black border border-white/[0.08]">MariaDB</span>
          </div>
        </div>
      </div>
    </section>
<section id="work">
<h2>Selected Work</h2>
      <div id="work-stack" className="stack-deck space-y-12 md:space-y-20 pb-8">
        <div className="stack-card-slot z-10" style={{ "--stack-index": 0 } as React.CSSProperties}>
          <div className="stack-card-depth origin-top">
            <div className="stack-card-arrive origin-bottom">
              <article className="velocity-skew stack-card-surface group relative overflow-hidden rounded-3xl border border-white/[0.11] hover:border-sky-300/45 transition-colors">
                <div className="stack-card-rim absolute top-0 inset-x-0 h-[1px] pointer-events-none z-20"></div>
                <div className="stack-card-veil absolute inset-0 bg-black pointer-events-none opacity-0 z-30"></div>
                <div className="flex items-center justify-between px-6 md:px-10 py-3 border-b border-white/[0.07] bg-black/60 text-sm font-medium">
                  <div className="flex items-center gap-2.5 text-sky-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
                    <span>ERP integration</span>
                  </div>
                </div>
                <div className="grid md:grid-cols-12 gap-8 items-center p-6 md:p-10">
                  <div className="md:col-span-7 overflow-hidden rounded-2xl bg-black border border-white/[0.08] relative aspect-[16/10] flex items-center justify-center">
                    <div className="parallax-inner w-[114%] h-[114%] bg-gradient-to-br from-sky-300/15 via-neutral-950 to-black p-6 md:p-8 flex flex-col justify-between">
                      <div className="flex justify-between items-center font-mono text-xs text-secondary">
                        <span>Payment workflow</span>
                      </div>
                      <div className="my-auto space-y-2.5 font-mono text-xs">
                        <div className="p-3 rounded-lg bg-black/90 border border-white/10 text-zinc-200 flex justify-between">
                          <span>Group invoices by currency</span>
                        </div>
                        <div className="p-3 rounded-lg bg-black/70 border border-white/5 text-body flex justify-between">
                          <span>Authorize payment batches</span>
                        </div>
                        <div className="p-3 rounded-lg bg-black/50 border border-white/5 text-secondary flex justify-between">
                          <span>Sync ledger entries</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-5 space-y-4">
                    <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-heading">Batch payments in ERPNext</h3>
                    <p className="text-sm text-body leading-relaxed">
                      I built a Frappe integration that groups invoices into payment batches and syncs the results to the ledger. Finance teams can process multiple currencies without re-entering each payment.
                    </p>
                    <div className="flex flex-wrap gap-2 font-mono text-[11px] text-body pt-2">
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">Python</span>
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">Frappe / ERPNext</span>
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">OAuth 2.0 JWT</span>
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">Docker</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
        <div className="stack-card-slot z-20" style={{ "--stack-index": 1 } as React.CSSProperties}>
          <div className="stack-card-depth origin-top">
            <div className="stack-card-arrive origin-bottom">
              <article className="velocity-skew stack-card-surface group relative overflow-hidden rounded-3xl border border-white/[0.11] hover:border-sky-300/45 transition-colors">
                <div className="stack-card-rim absolute top-0 inset-x-0 h-[1px] pointer-events-none z-20"></div>
                <div className="stack-card-veil absolute inset-0 bg-black pointer-events-none opacity-0 z-30"></div>
                <div className="flex items-center justify-between px-6 md:px-10 py-3 border-b border-white/[0.07] bg-black/60 text-sm font-medium">
                  <div className="flex items-center gap-2.5 text-sky-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
                    <span>Computer vision</span>
                  </div>
                </div>
                <div className="grid md:grid-cols-12 gap-8 items-center p-6 md:p-10">
                  <div className="md:col-span-5 md:order-1 order-2 space-y-4">
                    <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-heading">Document scanning API</h3>
                    <p className="text-sm text-body leading-relaxed">
                      Photos of documents often arrive tilted or unevenly lit. I built a FastAPI service that detects page edges, corrects perspective and improves contrast to make scans easier to read.
                    </p>
                    <div className="flex flex-wrap gap-2 font-mono text-[11px] text-body pt-2">
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">FastAPI</span>
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">OpenCV</span>
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">Gunicorn</span>
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">Coolify</span>
                    </div>
                  </div>
                  <div className="md:col-span-7 md:order-2 order-1 overflow-hidden rounded-2xl bg-black border border-white/[0.08] relative aspect-[16/10] flex items-center justify-center">
                    <div className="parallax-inner w-[114%] h-[114%] bg-gradient-to-bl from-sky-300/15 via-neutral-950 to-black p-6 md:p-8 flex flex-col justify-between">
                      <div className="flex justify-between items-center font-mono text-xs text-secondary">
                        <span>Image processing</span>
                      </div>
                      <div className="my-auto grid grid-cols-3 gap-3 font-mono text-[11px] text-center">
                        <div className="p-3.5 rounded-xl bg-black/85 border border-white/10">
                          <div className="text-zinc-200">Find edges</div>
                        </div>
                        <div className="p-3.5 rounded-xl bg-black/85 border border-sky-300/40">
                          <div className="text-zinc-200">Straighten</div>
                        </div>
                        <div className="p-3.5 rounded-xl bg-black/85 border border-white/10">
                          <div className="text-zinc-200">Adjust contrast</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
        <div className="stack-card-slot z-30" style={{ "--stack-index": 2 } as React.CSSProperties}>
          <div className="stack-card-depth origin-top">
            <div className="stack-card-arrive origin-bottom">
              <article className="velocity-skew stack-card-surface group relative overflow-hidden rounded-3xl border border-white/[0.11] hover:border-sky-300/45 transition-colors">
                <div className="stack-card-rim absolute top-0 inset-x-0 h-[1px] pointer-events-none z-20"></div>
                <div className="stack-card-veil absolute inset-0 bg-black pointer-events-none opacity-0 z-30"></div>
                <div className="flex items-center justify-between px-6 md:px-10 py-3 border-b border-white/[0.07] bg-black/60 text-sm font-medium">
                  <div className="flex items-center gap-2.5 text-sky-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
                    <span>Mobile development</span>
                  </div>
                </div>
                <div className="grid md:grid-cols-12 gap-8 items-center p-6 md:p-10">
                  <div className="md:col-span-7 overflow-hidden rounded-2xl bg-black border border-white/[0.08] relative aspect-[16/10] flex items-center justify-center">
                    <div className="parallax-inner w-[114%] h-[114%] bg-gradient-to-tr from-sky-300/15 via-neutral-950 to-black p-6 md:p-8 flex flex-col justify-between">
                      <div className="flex justify-between items-center font-mono text-xs text-secondary">
                        <span>Project workspace</span>
                      </div>
                      <div className="my-auto grid grid-cols-2 gap-4 font-mono text-xs">
                        <div className="p-4 rounded-xl bg-black/90 border border-white/10 space-y-2">
                          <div className="text-body text-[10px]">Milestones</div>
                          <div className="h-2 bg-sky-300/85 rounded w-4/5"></div>
                          <div className="h-2 bg-zinc-700 rounded w-3/5"></div>
                        </div>
                        <div className="p-4 rounded-xl bg-black/90 border border-white/10 space-y-2">
                          <div className="text-body text-[10px]">Mobile tests</div>
                          <div className="text-sky-300">Sign-in</div>
                          <div className="text-sky-300">Data sync</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-5 space-y-4">
                    <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-heading">A shared workspace for client projects</h3>
                    <p className="text-sm text-body leading-relaxed">
                      I built a mobile companion for tracking tasks, milestones and invoices. Clients can follow progress through private invites, and completed milestones trigger invoicing.
                    </p>
                    <div className="flex flex-wrap gap-2 font-mono text-[11px] text-body pt-2">
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">React Native / Expo</span>
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">Zustand</span>
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">Supabase RLS</span>
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">Maestro</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
<section id="process">
<h2>How I Work</h2>
      <div className="relative pl-8 md:pl-12 border-l border-zinc-800 space-y-16" id="timeline-container">
        <div id="timeline-spine" className="absolute top-0 left-[-1px] w-[2px] bg-sky-300 h-0 origin-top"></div>
        <div className="timeline-step relative">
          <span className="absolute -left-[37px] md:-left-[53px] top-1 w-3 h-3 rounded-full bg-black border-2 border-sky-300"></span>
          <h3 className="text-xl font-medium text-heading mb-2">Plan the work</h3>
          <p className="text-sm text-body max-w-2xl leading-relaxed">
            I map the user flow, define the API and decide how to store data and control access.
          </p>
        </div>
        <div className="timeline-step relative">
          <span className="absolute -left-[37px] md:-left-[53px] top-1 w-3 h-3 rounded-full bg-black border-2 border-zinc-600"></span>
          <h3 className="text-xl font-medium text-heading mb-2">Build and test</h3>
          <p className="text-sm text-body max-w-2xl leading-relaxed">
            I use GitHub Actions to build Docker images and Maestro to test key mobile flows.
          </p>
        </div>
        <div className="timeline-step relative">
          <span className="absolute -left-[37px] md:-left-[53px] top-1 w-3 h-3 rounded-full bg-black border-2 border-zinc-600"></span>
          <h3 className="text-xl font-medium text-heading mb-2">Deploy and monitor</h3>
          <p className="text-sm text-body max-w-2xl leading-relaxed">
            I deploy containers behind Traefik, configure TLS and check service health after each release.
          </p>
        </div>
      </div>
    </section>
<footer id="contact">
<h2>Get in Touch</h2>
<div className="contact-row">
  <a href={links.email}>{links.email.slice(7)}</a>
  <button type="button" id="copy-email-btn" data-email={links.email.slice(7)}>Copy email</button>
</div>
<div className="social">
  <a href={links.github}>GitHub</a>
  <a href={links.linkedin}>LinkedIn</a>
  <a href="#top">Back to top ↑</a>
</div>
</footer>
</main>
<Interactions />
</>);
}

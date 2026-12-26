import "./portfolio.css";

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
    <span>Email copied to clipboard</span>
  </div>
  <header className="fixed top-5 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-[1440px]">
    <nav className="flex items-center justify-between px-5 py-3 rounded-full bg-black/85 backdrop-blur-md border border-white/[0.1] shadow-lg">
      <a href="#top" className="nav-link font-mono text-sm font-medium tracking-tight flex items-center gap-2.5 group" data-magnetic="">
        <span className="w-2 h-2 rounded-full bg-sky-300 animate-pulse"></span>
        <span className="text-ice-white group-hover:text-sky-300 transition-colors">jk.dev</span>
        <span className="hidden sm:inline-block text-zinc-500 text-xs font-normal">{"// jayakrishnan"}</span>
      </a>
      <div className="hidden md:flex items-center gap-8 text-xs font-mono text-zinc-400">
        <a href="#architecture" className="nav-link hover:text-ice-white transition-colors py-1" data-magnetic="">01 // STACK</a>
        <a href="#work" className="nav-link hover:text-ice-white transition-colors py-1" data-magnetic="">02 // WORK</a>
        <a href="#process" className="nav-link hover:text-ice-white transition-colors py-1" data-magnetic="">03 // PIPELINE</a>
        <a href="#contact" className="nav-link hover:text-ice-white transition-colors py-1" data-magnetic="">04 // CONTACT</a>
      </div>
      <a href="#contact" className="nav-link px-3.5 py-1.5 rounded-full bg-ice-white text-black font-mono text-xs font-medium hover:bg-sky-300 transition-colors" data-magnetic="">
        INIT_PROJECT()
      </a>
    </nav>
  </header>
  <main id="top" className="grid-bg relative">
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 max-w-[1440px] mx-auto pt-28 pb-[clamp(36px,5vw,60px)]">
      <div className="hero-fade opacity-0 translate-y-4 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-neutral-950/80 w-fit mb-8 font-mono text-xs text-zinc-400">
        <svg aria-hidden="true" className="w-3.5 h-3.5 text-sky-300" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" x2="20" y1="19" y2="19"></line></svg>
        <span>JAYAKRISHNAN (JK) // FULL-STACK &amp; DEVOPS ENGINEER</span>
      </div>
      <h1 className="text-4xl sm:text-6xl md:text-8xl font-semibold tracking-tighter leading-[0.96] text-ice-white mb-8">
        <span className="line-mask"><span className="line-inner">Engineering</span></span>
        <span className="line-mask"><span className="line-inner text-zinc-500">resilient systems</span></span>
        <span className="line-mask"><span className="line-inner">&amp; fluid interfaces.</span></span>
      </h1>
      <div className="grid md:grid-cols-12 gap-8 items-end mt-4">
        <p className="hero-fade opacity-0 translate-y-4 md:col-span-7 text-base md:text-lg text-zinc-400 font-light leading-relaxed max-w-xl">
          Hi, I'm <span className="text-ice-white font-normal">Jayakrishnan</span>. I architect end-to-end web &amp; mobile applications, high-throughput APIs, ERP integrations, and self-hosted Linux cloud infrastructure with zero-downtime precision.
        </p>
        <div className="hero-fade opacity-0 translate-y-4 md:col-span-5 flex flex-wrap md:justify-end gap-3.5">
          <a href="#work" className="nav-link inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-ice-white text-black font-medium text-sm hover:bg-sky-300 transition-colors" data-magnetic="">
            <span>Explore Work</span>
            <svg aria-hidden="true" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7 7 10 10"></path><path d="M17 7v10H7"></path></svg>
          </a>
          <a href="#architecture" className="nav-link inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/15 bg-neutral-950/80 text-zinc-200 font-mono text-xs hover:border-sky-300/60 transition-colors" data-magnetic="">
            <svg aria-hidden="true" className="w-3.5 h-3.5 text-sky-300" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" x2="6" y1="3" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path></svg>
            <span>inspect_stack()</span>
          </a>
        </div>
      </div>
      <div className="hero-fade opacity-0 mt-16 md:mt-24 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-500">
        <span className="flex items-center gap-2">
          <svg aria-hidden="true" className="w-3.5 h-3.5 text-sky-300" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="7"></rect><path d="M12 6v4"></path></svg>
          SCROLL TO EXPERIENCE VELOCITY PHYSICS
        </span>
        <span id="scroll-velocity-readout" className="text-sky-300/90">VEL: 0.00 px/f</span>
      </div>
    </section>
    <div className="py-5 border-y border-white/[0.08] bg-black/90 overflow-hidden select-none">
      <div id="marquee-track" className="flex whitespace-nowrap gap-12 font-mono text-xs tracking-widest uppercase text-zinc-400 w-max">
        <div className="flex items-center gap-12 shrink-0">
          <span>NEXT.JS // ASTRO</span><span className="text-sky-300">✦</span>
          <span>REACT NATIVE &amp; EXPO</span><span className="text-sky-300">✦</span>
          <span>FASTAPI &amp; NESTJS</span><span className="text-sky-300">✦</span>
          <span>FRAPPE &amp; ERPNEXT</span><span className="text-sky-300">✦</span>
          <span>DOCKER &amp; TRAEFIK</span><span className="text-sky-300">✦</span>
          <span>POSTGRESQL &amp; REDIS</span><span className="text-sky-300">✦</span>
          <span>LINUX HARDENING</span><span className="text-sky-300">✦</span>
        </div>
        <div className="flex items-center gap-12 shrink-0" aria-hidden="true">
          <span>NEXT.JS // ASTRO</span><span className="text-sky-300">✦</span>
          <span>REACT NATIVE &amp; EXPO</span><span className="text-sky-300">✦</span>
          <span>FASTAPI &amp; NESTJS</span><span className="text-sky-300">✦</span>
          <span>FRAPPE &amp; ERPNEXT</span><span className="text-sky-300">✦</span>
          <span>DOCKER &amp; TRAEFIK</span><span className="text-sky-300">✦</span>
          <span>POSTGRESQL &amp; REDIS</span><span className="text-sky-300">✦</span>
          <span>LINUX HARDENING</span><span className="text-sky-300">✦</span>
        </div>
      </div>
    </div>
    <section className="py-[clamp(36px,5vw,60px)] px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="font-mono text-xs text-sky-300 mb-6 tracking-widest uppercase">00 // Why Scroll Matters</div>
      <p id="scrub-paragraph" className="text-2xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.22] text-ice-white">
        Great software is not just static pixels on a viewport. It is the harmony between sub-millisecond database queries, deterministic container orchestration, and tactile micro-interactions that respond effortlessly to human intent.
      </p>
    </section>
    <section id="architecture" className="py-[clamp(36px,5vw,60px)] px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
        <div>
          <div className="font-mono text-xs text-sky-300 mb-3 tracking-widest uppercase">01 // Core Topology</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">System Capabilities</h2>
        </div>
        <p className="font-mono text-xs text-zinc-500">HOVER CARDS FOR 3D PERSPECTIVE &amp; RADIAL SPOTLIGHT</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="bento-card md:col-span-7 rounded-2xl p-7 md:p-8 flex flex-col justify-between min-h-[310px] reveal-card">
          <div className="flex items-start justify-between relative z-10">
            <div className="p-3 rounded-xl bg-black border border-white/10 text-sky-300">
              <svg aria-hidden="true" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path></svg>
            </div>
            <span className="font-mono text-xs text-zinc-500">LAYER_01 // CLIENT</span>
          </div>
          <div className="my-8 relative z-10">
            <h3 className="text-2xl font-medium mb-2.5 text-ice-white">Web &amp; Cross-Platform Mobile</h3>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-lg">
              Crafting reactive interfaces with Next.js, Astro, and Tailwind CSS, alongside native-grade iOS &amp; Android experiences powered by React Native (Expo), TanStack Query, and automated Maestro E2E UI testing.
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
            <span className="font-mono text-xs text-sky-300 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-300 animate-ping"></span> 99.98% UPTIME
            </span>
          </div>
          <div className="my-6 relative z-10">
            <h3 className="text-2xl font-medium mb-2.5 text-ice-white">Self-Hosted Cloud &amp; DevOps</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Hardened Ubuntu servers orchestrated with Docker Compose, Coolify, and Dokploy. Automated CI/CD via GitHub Actions and zero-trust SSL routing through Traefik &amp; Nginx.
            </p>
          </div>
          <div className="p-3 rounded-lg bg-black/80 border border-white/[0.08] font-mono text-[11px] text-zinc-400 space-y-1 relative z-10">
            <div className="flex justify-between"><span>$ docker ps --format "{'{{.Names}}'}"</span><span className="text-sky-300">OK</span></div>
            <div className="text-zinc-500 truncate">traefik-proxy · api-gateway · redis-cache</div>
          </div>
        </div>
        <div className="bento-card md:col-span-5 rounded-2xl p-7 md:p-8 flex flex-col justify-between min-h-[300px] reveal-card">
          <div className="flex items-start justify-between relative z-10">
            <div className="p-3 rounded-xl bg-black border border-white/10 text-sky-300">
              <svg aria-hidden="true" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"></rect><rect width="6" height="6" x="9" y="9" rx="1"></rect><path d="M15 2v2"></path><path d="M15 20v2"></path><path d="M2 15h2"></path><path d="M2 9h2"></path><path d="M20 15h2"></path><path d="M20 9h2"></path><path d="M9 2v2"></path><path d="M9 20v2"></path></svg>
            </div>
            <span className="font-mono text-xs text-zinc-500">LAYER_02 // CORE API</span>
          </div>
          <div className="my-6 relative z-10">
            <h3 className="text-2xl font-medium mb-2.5 text-ice-white">Microservices &amp; Data</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              High-concurrency RESTful APIs built with FastAPI and NestJS, backed by PostgreSQL with Row-Level Security, Redis caching, and OpenCV image processing pipelines.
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
            <span className="font-mono text-xs text-zinc-500">LAYER_03 // ENTERPRISE</span>
          </div>
          <div className="my-6 relative z-10">
            <h3 className="text-2xl font-medium mb-2.5 text-ice-white">ERPNext &amp; FinTech Integrations</h3>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-lg">
              Custom Frappe Framework applications, automated multi-invoice B2B payment batching via OAuth JWT assertions, bi-directional accounting sync, and transactional messaging webhooks.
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
    <section id="work" className="py-[clamp(36px,5vw,60px)] px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
        <div>
          <div className="font-mono text-xs text-sky-300 mb-3 tracking-widest uppercase">02 // Production Deployments</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">Selected Engineering</h2>
        </div>
        <p className="font-mono text-xs text-zinc-500">3D SCALING STACK // VELOCITY PHYSICS &amp; PARALLAX</p>
      </div>
      <div id="work-stack" className="stack-deck space-y-12 md:space-y-20 pb-8">
        <div className="stack-card-slot z-10" style={{ "--stack-index": 0 } as React.CSSProperties}>
          <div className="stack-card-depth origin-top">
            <div className="stack-card-arrive origin-bottom">
              <article className="velocity-skew stack-card-surface group relative overflow-hidden rounded-3xl border border-white/[0.11] hover:border-sky-300/45 transition-colors">
                <div className="stack-card-rim absolute top-0 inset-x-0 h-[1px] pointer-events-none z-20"></div>
                <div className="stack-card-veil absolute inset-0 bg-black pointer-events-none opacity-0 z-30"></div>
                <div className="flex items-center justify-between px-6 md:px-10 py-3 border-b border-white/[0.07] bg-black/60 font-mono text-[11px] tracking-wider">
                  <div className="flex items-center gap-2.5 text-sky-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
                    <span>01 // FINTECH &amp; ERP AUTOMATION</span>
                  </div>
                  <span className="text-zinc-500 hidden sm:inline">DECK_LAYER [01 / 03]</span>
                </div>
                <div className="grid md:grid-cols-12 gap-8 items-center p-6 md:p-10">
                  <div className="md:col-span-7 overflow-hidden rounded-2xl bg-black border border-white/[0.08] relative aspect-[16/10] flex items-center justify-center">
                    <div className="parallax-inner w-[114%] h-[114%] bg-gradient-to-br from-sky-300/15 via-neutral-950 to-black p-6 md:p-8 flex flex-col justify-between">
                      <div className="flex justify-between items-center font-mono text-xs text-zinc-500">
                        <span>BATCH_ENGINE // JWT_AUTH</span>
                        <span className="text-sky-300">STATUS: 200 OK</span>
                      </div>
                      <div className="my-auto space-y-2.5 font-mono text-xs">
                        <div className="p-3 rounded-lg bg-black/90 border border-white/10 text-zinc-200 flex justify-between">
                          <span>POST /api/v2/payment-drafts</span>
                          <span className="text-sky-300">142ms</span>
                        </div>
                        <div className="p-3 rounded-lg bg-black/70 border border-white/5 text-zinc-400 flex justify-between">
                          <span>VERIFY client_assertion (RS256)</span>
                          <span className="text-sky-300">VALID</span>
                        </div>
                        <div className="p-3 rounded-lg bg-black/50 border border-white/5 text-zinc-500 flex justify-between">
                          <span>SYNC ERPNext Ledger Entries</span>
                          <span>COMMITTED</span>
                        </div>
                      </div>
                      <div className="text-[11px] font-mono text-zinc-600">SHA256: 8f9d2a...e41b</div>
                    </div>
                  </div>
                  <div className="md:col-span-5 space-y-4">
                    <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-ice-white">Automated B2B Payment &amp; Ledger Sync Engine</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      Engineered a zero-touch Python &amp; Frappe integration that aggregates multi-currency ERPNext invoices into automated B2B payment batches using cryptographic JWT client assertions and automated OAuth token rotation.
                    </p>
                    <div className="flex flex-wrap gap-2 font-mono text-[11px] text-zinc-400 pt-2">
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
                <div className="flex items-center justify-between px-6 md:px-10 py-3 border-b border-white/[0.07] bg-black/60 font-mono text-[11px] tracking-wider">
                  <div className="flex items-center gap-2.5 text-sky-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
                    <span>02 // COMPUTER VISION MICROSERVICE</span>
                  </div>
                  <span className="text-zinc-500 hidden sm:inline">DECK_LAYER [02 / 03]</span>
                </div>
                <div className="grid md:grid-cols-12 gap-8 items-center p-6 md:p-10">
                  <div className="md:col-span-5 md:order-1 order-2 space-y-4">
                    <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-ice-white">Document Boundary &amp; Perspective Pipeline</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      Containerized FastAPI microservice utilizing OpenCV and Pillow for automated document edge detection, perspective warp correction, deskewing, and adaptive thresholding—deployed on hardened Coolify infrastructure.
                    </p>
                    <div className="flex flex-wrap gap-2 font-mono text-[11px] text-zinc-400 pt-2">
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">FastAPI</span>
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">OpenCV</span>
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">Gunicorn</span>
                      <span className="px-2.5 py-1 rounded bg-black border border-white/10">Coolify</span>
                    </div>
                  </div>
                  <div className="md:col-span-7 md:order-2 order-1 overflow-hidden rounded-2xl bg-black border border-white/[0.08] relative aspect-[16/10] flex items-center justify-center">
                    <div className="parallax-inner w-[114%] h-[114%] bg-gradient-to-bl from-sky-300/15 via-neutral-950 to-black p-6 md:p-8 flex flex-col justify-between">
                      <div className="flex justify-between items-center font-mono text-xs text-zinc-500">
                        <span>CV2_PIPELINE // WORKERS: 4</span>
                        <span className="text-sky-300">HEALTH: PASSING</span>
                      </div>
                      <div className="my-auto grid grid-cols-3 gap-3 font-mono text-[11px] text-center">
                        <div className="p-3.5 rounded-xl bg-black/85 border border-white/10">
                          <div className="text-zinc-500 mb-1">STEP 01</div>
                          <div className="text-zinc-200">Canny Edge</div>
                        </div>
                        <div className="p-3.5 rounded-xl bg-black/85 border border-sky-300/40">
                          <div className="text-sky-300 mb-1">STEP 02</div>
                          <div className="text-zinc-200">4-Point Warp</div>
                        </div>
                        <div className="p-3.5 rounded-xl bg-black/85 border border-white/10">
                          <div className="text-zinc-500 mb-1">STEP 03</div>
                          <div className="text-zinc-200">CLAHE Norm</div>
                        </div>
                      </div>
                      <div className="text-[11px] font-mono text-zinc-600">CONTAINER: ghcr.io/vision-preprocess:latest</div>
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
                <div className="flex items-center justify-between px-6 md:px-10 py-3 border-b border-white/[0.07] bg-black/60 font-mono text-[11px] tracking-wider">
                  <div className="flex items-center gap-2.5 text-sky-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-300"></span>
                    <span>03 // COLLABORATION &amp; MOBILE ARCHITECTURE</span>
                  </div>
                  <span className="text-zinc-500 hidden sm:inline">DECK_LAYER [03 / 03]</span>
                </div>
                <div className="grid md:grid-cols-12 gap-8 items-center p-6 md:p-10">
                  <div className="md:col-span-7 overflow-hidden rounded-2xl bg-black border border-white/[0.08] relative aspect-[16/10] flex items-center justify-center">
                    <div className="parallax-inner w-[114%] h-[114%] bg-gradient-to-tr from-sky-300/15 via-neutral-950 to-black p-6 md:p-8 flex flex-col justify-between">
                      <div className="flex justify-between items-center font-mono text-xs text-zinc-500">
                        <span>WORKSPACE_OS // REALTIME</span>
                        <span className="text-sky-300">WS: CONNECTED</span>
                      </div>
                      <div className="my-auto grid grid-cols-2 gap-4 font-mono text-xs">
                        <div className="p-4 rounded-xl bg-black/90 border border-white/10 space-y-2">
                          <div className="text-zinc-400 text-[10px]">GANTT &amp; MILESTONES</div>
                          <div className="h-2 bg-sky-300/85 rounded w-4/5"></div>
                          <div className="h-2 bg-zinc-700 rounded w-3/5"></div>
                        </div>
                        <div className="p-4 rounded-xl bg-black/90 border border-white/10 space-y-2">
                          <div className="text-zinc-400 text-[10px]">MAESTRO E2E SUITE</div>
                          <div className="text-sky-300">✓ auth_flow.yaml</div>
                          <div className="text-sky-300">✓ sync_state.yaml</div>
                        </div>
                      </div>
                      <div className="text-[11px] font-mono text-zinc-600">STACK: Expo SDK · TanStack · Supabase</div>
                    </div>
                  </div>
                  <div className="md:col-span-5 space-y-4">
                    <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-ice-white">Client &amp; Developer Relationship Platform</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      Unified project management and mobile companion suite featuring interactive Kanban &amp; Gantt timelines, token-gated client invite links, automated milestone invoicing, and deterministic iOS simulator E2E test suites.
                    </p>
                    <div className="flex flex-wrap gap-2 font-mono text-[11px] text-zinc-400 pt-2">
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
    <section id="process" className="py-[clamp(36px,5vw,60px)] px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="mb-16">
        <div className="font-mono text-xs text-sky-300 mb-3 tracking-widest uppercase">03 // Execution Pipeline</div>
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">From Commit to Production</h2>
      </div>
      <div className="relative pl-8 md:pl-12 border-l border-zinc-800 space-y-16" id="timeline-container">
        <div id="timeline-spine" className="absolute top-0 left-[-1px] w-[2px] bg-sky-300 h-0 origin-top"></div>
        <div className="timeline-step relative">
          <span className="absolute -left-[37px] md:-left-[53px] top-1 w-3 h-3 rounded-full bg-black border-2 border-sky-300"></span>
          <div className="font-mono text-xs text-sky-300 mb-1">STAGE 01 // DESIGN &amp; SCHEMA</div>
          <h3 className="text-xl font-medium text-ice-white mb-2">Type-Safe Contracts &amp; Database Modeling</h3>
          <p className="text-sm text-zinc-400 max-w-2xl leading-relaxed">
            Every system starts with strict DTO validation, normalized PostgreSQL/MariaDB schemas, Row-Level Security policies, and component tokens mapped directly from Figma specifications.
          </p>
        </div>
        <div className="timeline-step relative">
          <span className="absolute -left-[37px] md:-left-[53px] top-1 w-3 h-3 rounded-full bg-black border-2 border-zinc-600"></span>
          <div className="font-mono text-xs text-sky-300 mb-1">STAGE 02 // AUTOMATED VERIFICATION</div>
          <h3 className="text-xl font-medium text-ice-white mb-2">CI Pipelines &amp; Maestro UI Automation</h3>
          <p className="text-sm text-zinc-400 max-w-2xl leading-relaxed">
            GitHub Actions compile multi-stage Docker images, push artifacts to GHCR, and run reproducible end-to-end Maestro YAML flows across mobile and web viewports.
          </p>
        </div>
        <div className="timeline-step relative">
          <span className="absolute -left-[37px] md:-left-[53px] top-1 w-3 h-3 rounded-full bg-black border-2 border-zinc-600"></span>
          <div className="font-mono text-xs text-sky-300 mb-1">STAGE 03 // HARDENED ORCHESTRATION</div>
          <h3 className="text-xl font-medium text-ice-white mb-2">Zero-Downtime Container Rollout</h3>
          <p className="text-sm text-zinc-400 max-w-2xl leading-relaxed">
            Deployed onto UFW/Fail2Ban-hardened Linux nodes behind Traefik reverse proxies with automated Let's Encrypt TLS termination, healthchecks, and Redis cache warming.
          </p>
        </div>
      </div>
    </section>
    <footer id="contact" className="py-[clamp(36px,5vw,60px)] px-6 md:px-12 border-t border-white/[0.1] bg-black">
      <div className="max-w-[1440px] mx-auto flex flex-col justify-between min-h-[45vh]">
        <div className="space-y-5">
          <div className="font-mono text-xs text-sky-300 tracking-widest uppercase">04 // Initiate Handshake</div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tighter text-ice-white max-w-3xl">
            Ready to architect your next system with JK?
          </h2>
        </div>
        <div className="my-12 flex flex-wrap gap-4">
          <button id="copy-email-btn" type="button" className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-sky-300 text-black font-mono text-sm font-medium hover:bg-sky-200 transition-colors" data-magnetic="">
            <svg aria-hidden="true" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>
            <span>jayakrishnanpv152@gmail.com</span>
          </button>
          <a href="#top" className="nav-link inline-flex items-center gap-2 px-6 py-4 rounded-full border border-white/15 bg-neutral-950 text-zinc-200 font-mono text-sm hover:border-sky-300/60 transition-colors" data-magnetic="">
            <svg aria-hidden="true" className="w-4 h-4 text-sky-300" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path></svg>
            <span>Back to Top</span>
          </a>
        </div>
        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-zinc-500">
          <div>© <span id="year"></span> JAYAKRISHNAN (JK) // ALL SYSTEMS OPERATIONAL</div>
          <div className="flex items-center gap-6">
            <span>LATENCY: 12ms</span>
            <span>LENIS + GSAP SCROLLTRIGGER</span>
          </div>
        </div>
      </div>
    </footer>
  </main>
  <script defer src="https://unpkg.com/lenis@1.1.18/dist/lenis.min.js"></script>
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script defer src="/ui/motion.js"></script>
  </>);
}

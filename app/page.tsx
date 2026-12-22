"use client";

import { useState } from "react";

type FilterTab = "All" | "Mobile" | "Enterprise" | "Web & POS";

interface ProjectItem {
  title: string;
  tag: string;
  filter: Exclude<FilterTab, "All">;
  description: string;
  stack: string[];
  accentBar: string;
}

export default function Home() {
  const [dark, setDark] = useState(true);
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All");
  const [copied, setCopied] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    usedIn: string;
  } | null>(null);

  const email = "uththaraamarajeewa915@gmail.com";

  const projects: ProjectItem[] = [
    {
      title: "FruitNatura",
      tag: "Mobile & Admin Portal",
      filter: "Mobile",
      description:
        "Android m-commerce experience with Cloud Firestore catalogs, FCM notifications, Google Maps routing, PayHere sandbox checkout, shake verification, and a JSP/Servlet admin panel.",
      stack: ["Java", "Android", "Firebase", "Maps API", "PayHere", "JSP/Servlets"],
      accentBar: "from-emerald-500/30 via-teal-500/15 to-transparent",
    },
    {
      title: "BerryBuzz",
      tag: "Cross-Platform Chat",
      filter: "Mobile",
      description:
        "Mobile messaging application crafted with React Native, TypeScript, and Tailwind CSS, backed by Node.js for real-time conversations and contact workflows.",
      stack: ["React Native", "TypeScript", "Tailwind CSS", "Node.js"],
      accentBar: "from-teal-500/30 via-cyan-500/15 to-transparent",
    },
    {
      title: "GlobalTrade SCM & SmartCity360",
      tag: "Enterprise Java",
      filter: "Enterprise",
      description:
        "Multi-module Jakarta EE supply chain system (EJB, JPA/Hibernate, Payara Server 6) alongside a smart city app demonstrating Decorator, Composite, Chain of Responsibility, Flyweight, and Interpreter patterns.",
      stack: ["Jakarta EE 10", "EJB", "Hibernate", "MySQL", "Payara 6", "Bootstrap 5"],
      accentBar: "from-amber-500/25 via-emerald-500/15 to-transparent",
    },
    {
      title: "Shoe Heaven",
      tag: "Full-Stack Web",
      filter: "Web & POS",
      description:
        "Footwear storefront with filtering, cart state, PayHere checkout, and a MySQL-backed admin panel for catalog and order operations.",
      stack: ["PHP", "MySQL", "Bootstrap", "JavaScript", "PayHere"],
      accentBar: "from-cyan-500/25 via-emerald-500/15 to-transparent",
    },
    {
      title: "FluffyWinks",
      tag: "Java Web App",
      filter: "Enterprise",
      description:
        "E-commerce web application for plush products using Hibernate ORM and MySQL on GlassFish Server with integrated checkout.",
      stack: ["Java", "Hibernate ORM", "MySQL", "GlassFish", "PayHere"],
      accentBar: "from-emerald-500/25 via-lime-500/10 to-transparent",
    },
    {
      title: "BookMemo & Retail POS",
      tag: "Apps & Desktop",
      filter: "Web & POS",
      description:
        "TypeScript reading/memo tracker paired with Java desktop Point-of-Sale systems covering billing, inventory updates, and reporting.",
      stack: ["TypeScript", "Java SE", "Swing", "MySQL"],
      accentBar: "from-teal-500/25 via-slate-500/15 to-transparent",
    },
  ];

  const skillItems = [
    { name: "Java SE / Jakarta EE", usedIn: "GlobalTrade SCM, SmartCity360, FluffyWinks" },
    { name: "TypeScript", usedIn: "BerryBuzz, BookMemo App, Next.js UI" },
    { name: "JavaScript", usedIn: "Shoe Heaven, FluffyWinks, Web Frontends" },
    { name: "PHP", usedIn: "Shoe Heaven E-Commerce & Admin" },
    { name: "SQL & MySQL", usedIn: "GlobalTrade SCM, Shoe Heaven, POS Systems" },
    { name: "Next.js", usedIn: "isoo-portfolio (App Router & Tailwind)" },
    { name: "Android SDK", usedIn: "FruitNatura M-Commerce App" },
    { name: "React Native", usedIn: "BerryBuzz Cross-Platform Chat" },
    { name: "EJB & JPA/Hibernate", usedIn: "GlobalTrade SCM & FluffyWinks" },
    { name: "Firebase", usedIn: "FruitNatura (Auth, Firestore, Storage, FCM)" },
    { name: "Node.js", usedIn: "BerryBuzz Backend Services" },
    { name: "Payara / GlassFish / Tomcat", usedIn: "Enterprise & Servlet Deployments" },
    { name: "Tailwind CSS & Bootstrap 5", usedIn: "Responsive Web & Mobile Styling" },
    { name: "Git & GitHub", usedIn: "Version Control & GitHub Desktop Workflows" },
    { name: "Maven & Postman", usedIn: "Multi-Module Builds & API Testing" },
    { name: "Google Maps & PayHere", usedIn: "Routing & Sandbox Checkout Integrations" },
  ];

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((item) => item.filter === activeFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  // Distinct Emerald + Slate palette with Light & Dark support
  const shellBg = dark
    ? "bg-[#090d10] text-slate-100"
    : "bg-[#f4f7f6] text-slate-900";
  const gridOverlay = dark
    ? "bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-35"
    : "bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-45";
  const pillNav = dark
    ? "bg-[#0f161b]/90 border-slate-800/90"
    : "bg-white/90 border-slate-200/90 shadow-sm";
  const surface = dark
    ? "bg-[#0f161b] border-slate-800/90"
    : "bg-white border-slate-200 shadow-sm";
  const chip = dark
    ? "bg-slate-900/90 border-slate-800 text-slate-200"
    : "bg-slate-100 border-slate-200 text-slate-700";
  const muted = dark ? "text-slate-300" : "text-slate-600";
  const subtle = dark ? "text-slate-400" : "text-slate-500";
  const emeraldText = dark ? "text-emerald-400" : "text-emerald-700";
  const primaryBtn = dark
    ? "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
    : "bg-emerald-600 text-white hover:bg-emerald-500";
  const ghostBtn = dark
    ? "border-slate-700 text-slate-100 hover:bg-slate-900"
    : "border-slate-300 text-slate-800 hover:bg-slate-100";

  return (
    <div className={`relative min-h-screen transition-colors duration-300 ${shellBg}`}>
      <div className={`pointer-events-none fixed inset-0 ${gridOverlay}`} />

      {/* Floating Pill Navbar + Light/Dark Toggle */}
      <header className="sticky top-4 z-30 px-4">
        <div
          className={`mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border px-4 py-2.5 backdrop-blur-md ${pillNav}`}
        >
          <a href="#home" className="text-sm font-bold tracking-tight px-2">
            IU<span className={emeraldText}>.</span>
          </a>

          <nav className="hidden items-center gap-5 text-xs font-medium sm:flex">
            <a href="#home" className={`${muted} hover:text-emerald-500 transition`}>
              Home
            </a>
            <a href="#about" className={`${muted} hover:text-emerald-500 transition`}>
              About
            </a>
            <a href="#skills" className={`${muted} hover:text-emerald-500 transition`}>
              Skills
            </a>
            <a href="#projects" className={`${muted} hover:text-emerald-500 transition`}>
              Projects
            </a>
            <a href="#contact" className={`${muted} hover:text-emerald-500 transition`}>
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              aria-label="Switch between light and dark mode"
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition cursor-pointer ${ghostBtn}`}
            >
              {dark ? "Light" : "Dark"}
            </button>
            <a
              href="/Isuri_Uththara_Amarajeewa_Software_Engineering_CV.pdf"
              download
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${primaryBtn}`}
            >
              CV
            </a>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl px-6 pb-20 pt-12 space-y-24">
        {/* Hero: Headline + Code Card */}
        <section id="home" className="scroll-mt-24 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-5">
            <div className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium ${chip}`}>
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Open to Software Engineering Internships
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight leading-[1.06] sm:text-6xl">
              Engineering systems{" "}
              <span className={emeraldText}>built to last.</span>
            </h1>

            <p className={`text-base font-medium ${subtle}`}>
              <span className={dark ? "text-slate-100" : "text-slate-900"}>
                Isuri Uththara Amarajeewa
              </span>{" "}
              — Full-Stack & Mobile Developer
            </p>

            <p className={`max-w-xl text-sm leading-relaxed sm:text-base ${muted}`}>
              Crafting reliable Android apps, cross-platform interfaces, and Jakarta EE
              enterprise backends with clean architecture and practical UX.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${primaryBtn}`}
              >
                Explore Work
              </a>
              <a
                href="/Isuri_Uththara_Amarajeewa_Software_Engineering_CV.pdf"
                download
                className={`rounded-xl border px-5 py-2.5 text-sm font-semibold transition ${ghostBtn}`}
              >
                Download CV
              </a>
              <a
                href="https://github.com/Isoo915"
                target="_blank"
                rel="noreferrer"
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${ghostBtn}`}
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Original Editor Card */}
          <div className={`overflow-hidden rounded-2xl border ${surface}`}>
            <div className="flex items-center justify-between border-b border-slate-800/60 px-4 py-3 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className={`font-mono ${subtle}`}>isuri.profile.ts</span>
              <span className={`font-mono ${subtle}`}>UTF-8</span>
            </div>

            <pre className="overflow-x-auto p-5 font-mono text-xs leading-6 sm:text-[13px]">
              <code>
                <span className={emeraldText}>const</span> engineer = {"{\n"}
                {"  "}name: <span className="text-amber-300">"Isuri Amarajeewa"</span>,{"\n"}
                {"  "}degree: <span className="text-amber-300">"BSc (Hons) Software Eng."</span>,{"\n"}
                {"  "}focus: [<span className="text-amber-300">"Jakarta EE"</span>, <span className="text-amber-300">"Android"</span>, <span className="text-amber-300">"Next.js"</span>],{"\n"}
                {"  "}extra: [<span className="text-amber-300">"HRM"</span>, <span className="text-amber-300">"Psychology"</span>],{"\n"}
                {"  "}internshipReady: <span className={emeraldText}>true</span>,{"\n"}
                {"};\n"}
              </code>
            </pre>

            <div className="flex items-center justify-between border-t border-slate-800/60 px-4 py-2.5 text-[11px]">
              <span className={`flex items-center gap-1.5 ${muted}`}>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                6+ End-to-End Builds
              </span>
              <span className={`font-mono ${subtle}`}>main · vercel</span>
            </div>
          </div>
        </section>

        {/* About Bento Grid */}
        <section id="about" className="scroll-mt-24 space-y-6">
          <div>
            <p className={`text-xs font-semibold uppercase tracking-widest ${emeraldText}`}>
              Profile
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">Background & Approach</h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className={`overflow-hidden rounded-2xl border ${surface}`}>
              <img
                src="/profilepic.jpeg"
                alt="Isuri Uththara Amarajeewa"
                className="h-80 w-full object-cover"
              />
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="font-semibold">Isuri Uththara Amarajeewa</p>
                  <p className={`text-xs ${subtle}`}>Software Engineering Undergraduate</p>
                </div>
                <span className={`rounded-full border px-2.5 py-1 text-[11px] ${chip}`}>
                  Sri Lanka
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className={`rounded-2xl border p-5 sm:col-span-2 space-y-2 ${surface}`}>
                <p className={`text-xs font-semibold uppercase ${emeraldText}`}>Education</p>
                <h3 className="text-lg font-semibold">BSc (Hons) in Software Engineering</h3>
                <p className={`text-sm ${subtle}`}>Birmingham City University (2023–2026)</p>
                <p className={`text-sm leading-relaxed ${muted}`}>
                  Complemented by studies in HRM & Industrial Psychology (Eurasian Campus)
                  and a Diploma in Psychology (OTHM), bringing strong team communication alongside
                  systems engineering.
                </p>
              </div>

              <div className={`rounded-2xl border p-5 space-y-1.5 ${surface}`}>
                <p className="text-xs font-semibold uppercase text-emerald-400">Architecture</p>
                <p className={`text-sm leading-relaxed ${muted}`}>
                  Multi-module Jakarta EE, REST/Firebase backends, relational MySQL schemas, and
                  reusable UI components.
                </p>
              </div>

              <div className={`rounded-2xl border p-5 space-y-1.5 ${surface}`}>
                <p className="text-xs font-semibold uppercase text-emerald-400">Direct Contact</p>
                <p className={`text-xs ${subtle}`}>Available for onsite, hybrid, or remote roles.</p>
                <div className="flex items-center justify-between gap-2 pt-2">
                  <span className="truncate font-mono text-xs">{email}</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`shrink-0 rounded-lg border px-2.5 py-1 text-xs font-medium cursor-pointer ${ghostBtn}`}
                  >
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Spotlight & Wave Skills */}
        <section id="skills" className="scroll-mt-24 space-y-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className={`text-xs font-semibold uppercase tracking-widest ${emeraldText}`}>
                Capabilities
              </p>
              <h2 className="text-2xl font-bold sm:text-3xl">Tools & Technologies</h2>
            </div>
            <p className={`text-xs ${subtle}`}>Hover to spotlight · Click a pill for context</p>
          </div>

          <div className={`rounded-2xl border p-6 space-y-5 ${surface}`}>
            <div className="skill-group flex flex-wrap gap-2.5">
              {skillItems.map((item, idx) => {
                const isSelected = selectedSkill?.name === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() =>
                      setSelectedSkill((prev) => (prev?.name === item.name ? null : item))
                    }
                    style={{ animationDelay: `${(idx % 6) * 0.28}s` }}
                    className={`skill-float inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200 cursor-pointer hover:-translate-y-1 hover:border-emerald-400 hover:shadow-md hover:shadow-emerald-500/10 ${
                      isSelected
                        ? "border-emerald-400 ring-2 ring-emerald-400/40 " + chip
                        : chip
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {item.name}
                  </button>
                );
              })}
            </div>

            <div
              className={`flex min-h-11 items-center justify-between rounded-xl border px-4 py-2.5 text-xs ${
                dark ? "border-slate-800/80 bg-slate-950/60" : "border-slate-200 bg-slate-50"
              }`}
            >
              {selectedSkill ? (
                <>
                  <p className={muted}>
                    <span className={`font-semibold ${emeraldText}`}>{selectedSkill.name}:</span>{" "}
                    {selectedSkill.usedIn}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    className={`ml-4 shrink-0 underline cursor-pointer ${subtle}`}
                  >
                    Clear
                  </button>
                </>
              ) : (
                <p className={subtle}>
                  Select any technology pill above to see where it fits in your builds.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Projects with Filter Tabs */}
        <section id="projects" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className={`text-xs font-semibold uppercase tracking-widest ${emeraldText}`}>
                Selected Work
              </p>
              <h2 className="text-2xl font-bold sm:text-3xl">Projects & Systems</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["All", "Mobile", "Enterprise", "Web & POS"] as FilterTab[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    activeFilter === tab ? primaryBtn : `border ${ghostBtn}`
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project.title}
                className={`overflow-hidden rounded-2xl border flex flex-col justify-between ${surface}`}
              >
                <div>
                  <div className={`h-24 w-full bg-gradient-to-br ${project.accentBar} flex items-end p-4`}>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${chip}`}>
                      {project.tag}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="text-lg font-bold">{project.title}</h3>
                    <p className={`text-sm leading-relaxed ${muted}`}>{project.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 px-5 pb-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-md border px-2 py-0.5 text-[11px] ${chip}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className={`scroll-mt-24 rounded-2xl border p-8 text-center space-y-4 ${surface}`}>
          <p className={`text-xs font-semibold uppercase tracking-widest ${emeraldText}`}>
            Contact
          </p>
          <h2 className="text-2xl font-bold sm:text-3xl">Let's Connect</h2>
          <p className={`mx-auto max-w-lg text-sm ${muted}`}>
            Open to Software Engineering internship opportunities, full-stack builds, and team
            collaborations.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <a
              href={`mailto:${email}`}
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${primaryBtn}`}
            >
              Email Me
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`rounded-xl border px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${ghostBtn}`}
            >
              {copied ? "Email Copied" : "Copy Address"}
            </button>
          </div>
        </section>
      </main>

      <footer className={`relative border-t py-6 text-center text-xs ${subtle} ${dark ? "border-slate-800/80" : "border-slate-200"}`}>
        © 2027 Isuri Uththara Amarajeewa
      </footer>
    </div>
  );
}

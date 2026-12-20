"use client";

import { useState } from "react";

export default function Home() {
  const [dark, setDark] = useState(true);

  const projects = [
    {
      title: "FruitNatura",
      category: "Android & Web Full-Stack",
      stack:
        "Java, Android SDK, Firebase (Auth, Firestore, Storage, FCM), PayHere, Google Maps API, JSP/Servlets, Tomcat",
      description:
        "Native Android m-commerce app with Cloud Firestore catalogs, FCM push notifications, Google Maps delivery routing, PayHere checkout, accelerometer shake-to-verify, and a JSP/Servlet admin portal.",
    },
    {
      title: "BerryBuzz",
      category: "Mobile & Backend",
      stack: "React Native, TypeScript, Tailwind CSS, Node.js",
      description:
        "Responsive cross-platform real-time messaging app styled with Tailwind CSS, supporting contact management and a Node.js backend for low-latency chat.",
    },
    {
      title: "GlobalTrade SCM & SmartCity360",
      category: "Enterprise Java Systems",
      stack:
        "Jakarta EE 10, EJB, JPA/Hibernate, MySQL, Payara Server 6, Maven (Multi-Module), Bootstrap 5, JAAS, Postman",
      description:
        "Multi-module EJB/WAR/EAR supply chain management system with JAAS security, timers, and interceptors, plus a smart city platform applying Decorator, Composite, Chain of Responsibility, Flyweight, and Interpreter patterns.",
    },
    {
      title: "Shoe Heaven",
      category: "Web Application",
      stack: "PHP, MySQL, HTML5, CSS3, JavaScript, Bootstrap, PayHere",
      description:
        "Responsive footwear e-commerce platform with dynamic filtering, shopping cart management, PayHere checkout, and a MySQL admin dashboard for inventory and orders.",
    },
    {
      title: "FluffyWinks",
      category: "Java Web Full-Stack",
      stack: "Java, JavaScript, HTML5, CSS3, Hibernate ORM, MySQL, GlassFish Server, PayHere",
      description:
        "Interactive soft toy e-commerce web application built with Hibernate ORM and MySQL deployed on GlassFish Server, featuring catalog browsing, cart operations, and PayHere checkout.",
    },
    {
      title: "BookMemo App & Retail POS Systems",
      category: "Mobile & Desktop Apps",
      stack: "TypeScript | Java SE, Swing, MySQL",
      description:
        "Structured book-tracking and note-taking app built with TypeScript, alongside desktop Point-of-Sale (POS) solutions in Java featuring automated billing, inventory tracking, and sales reports.",
    },
  ];

  const skills = [
    {
      label: "Programming Languages",
      value: "Java (SE / EE / Jakarta EE), TypeScript, JavaScript, PHP, SQL, HTML5, CSS3",
    },
    {
      label: "Frameworks & Mobile",
      value:
        "Android SDK, React Native, Next.js, Hibernate / JPA, EJB, JSP, Servlets, Node.js, Bootstrap 5, Tailwind CSS, Java Swing",
    },
    {
      label: "Databases, Cloud & Servers",
      value:
        "MySQL, Firebase (Authentication, Cloud Firestore, Storage, Cloud Messaging), Payara Server 6, GlassFish, Apache Tomcat, XAMPP",
    },
    {
      label: "Tools & APIs",
      value:
        "Git, GitHub, Maven, Postman, Google Maps API, PayHere Payment Gateway, IntelliJ IDEA, Android Studio, VS Code, NetBeans",
    },
    {
      label: "Languages",
      value: "English, Sinhala",
    },
  ];

  const education = [
    {
      degree: "BSc (Hons) in Software Engineering",
      period: "2023 – 2026",
      institution: "Java Institute for Advanced Technology",
      details:
        "Relevant Coursework: Object-Oriented Programming, Enterprise Application Development (EJB / Jakarta EE), Mobile App Development, Software Design Patterns, Database Management Systems, Business Process Management, Cyber Law.",
    },
    {
      degree: "Diploma in Human Resource Management & Industrial Psychology",
      period: "In Progress",
      institution: "EURASIAN CAMPUS",
      details: "",
    },
    {
      degree: "Diploma in Psychology",
      period: "2026",
      institution: "OTHM Qualifications",
      details: "",
    },
    {
      degree: "Secondary Education (G.C.E. O/L & A/L)",
      period: "O/L: 2018 | A/L: 2021 – 2022",
      institution: "Sanghamitta Balika Vidyalaya",
      details: "",
    },
  ];

  // Theme helper classes
  const bg = dark ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900";
  const navBg = dark
    ? "bg-slate-950/80 border-slate-800"
    : "bg-white/80 border-slate-200";
  const card = dark
    ? "bg-slate-900/60 border-slate-800 hover:border-sky-500/50"
    : "bg-white border-slate-200 hover:border-sky-500 shadow-sm";
  const muted = dark ? "text-slate-300" : "text-slate-600";
  const subtle = dark ? "text-slate-400" : "text-slate-500";
  const headingBorder = dark ? "border-slate-800" : "border-slate-200";
  const accent = dark ? "text-sky-400" : "text-sky-600";
  const outlineBtn = dark
    ? "border-slate-700 text-slate-200 hover:border-slate-500 hover:bg-slate-900"
    : "border-slate-300 text-slate-800 hover:border-slate-400 hover:bg-slate-100";

  return (
    <div className={`min-h-screen transition-colors duration-300 ${bg}`}>
      {/* Sticky Navbar with Theme Toggle */}
      <header className={`sticky top-0 z-10 border-b backdrop-blur-md ${navBg}`}>
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-bold tracking-tight">
            Isuri<span className={accent}>.</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium sm:flex">
            <a href="#projects" className={`${muted} hover:text-sky-500 transition`}>
              Projects
            </a>
            <a href="#skills" className={`${muted} hover:text-sky-500 transition`}>
              Skills
            </a>
            <a href="#education" className={`${muted} hover:text-sky-500 transition`}>
              Education
            </a>
          </nav>

          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle light and dark theme"
            className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${outlineBtn}`}
          >
            {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-14 space-y-20">
        {/* Hero Section */}
        <section className="flex flex-col-reverse items-center gap-10 md:flex-row md:justify-between">
          <div className="space-y-4 text-center md:text-left">
            <p className={`text-sm font-semibold uppercase tracking-widest ${accent}`}>
              Software Engineering Undergraduate
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Isuri Uththara Amarajeewa
            </h1>
            <p className={`max-w-xl leading-relaxed ${muted}`}>
              Full-stack and mobile application developer building end-to-end systems
              across Android, React Native (TypeScript), PHP/Bootstrap, and Jakarta EE
              enterprise backends. Passionate about turning complex business workflows
              into clean, maintainable software.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 md:justify-start">
              <a
                href="/Isuri_Uththara_Amarajeewa_Software_Engineering_CV.pdf"
                download
                className="rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-400 transition"
              >
                Download CV (PDF)
              </a>
              <a
                href="#projects"
                className={`rounded-lg border px-5 py-2.5 text-sm font-semibold transition ${outlineBtn}`}
              >
                View Projects
              </a>
              <a
                href="mailto:your.email@example.com"
                className={`rounded-lg border px-5 py-2.5 text-sm font-semibold transition ${outlineBtn}`}
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Profile Photo from public/profilepic.jpeg */}
          <div className="shrink-0">
            <img
              src="/profilepic.jpeg"
              alt="Isuri Uththara Amarajeewa"
              className={`h-48 w-48 rounded-full object-cover border-4 shadow-lg sm:h-56 sm:w-56 ${dark ? "border-slate-800" : "border-white"
                }`}
            />
          </div>
        </section>

        {/* Technical Projects */}
        <section id="projects" className="scroll-mt-24 space-y-6">
          <h2 className={`border-b pb-2 text-2xl font-semibold ${headingBorder}`}>
            Technical Projects
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((p) => (
              <div
                key={p.title}
                className={`rounded-xl border p-5 space-y-2 transition ${card}`}
              >
                <p className={`text-xs font-semibold uppercase tracking-wide ${accent}`}>
                  {p.category}
                </p>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className={`text-sm leading-relaxed ${muted}`}>{p.description}</p>
                <p className={`pt-2 text-xs leading-relaxed ${subtle}`}>{p.stack}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills & Technologies */}
        <section id="skills" className="scroll-mt-24 space-y-5">
          <h2 className={`border-b pb-2 text-2xl font-semibold ${headingBorder}`}>
            Skills & Technologies
          </h2>
          <div className={`rounded-xl border p-6 space-y-4 ${card}`}>
            {skills.map((s) => (
              <div key={s.label} className="flex flex-col gap-1 sm:flex-row sm:gap-4 text-sm">
                <span className={`font-semibold sm:w-52 shrink-0 ${accent}`}>
                  {s.label}:
                </span>
                <span className={muted}>{s.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="scroll-mt-24 space-y-5">
          <h2 className={`border-b pb-2 text-2xl font-semibold ${headingBorder}`}>
            Education
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {education.map((edu) => (
              <div key={edu.degree} className={`rounded-xl border p-5 space-y-1.5 ${card}`}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-semibold">{edu.degree}</h3>
                  <span className={`text-xs font-semibold ${accent}`}>{edu.period}</span>
                </div>
                <p className={`text-sm font-medium ${subtle}`}>{edu.institution}</p>
                {edu.details && (
                  <p className={`pt-1 text-xs leading-relaxed ${muted}`}>{edu.details}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className={`border-t pt-6 text-center text-xs ${headingBorder} ${subtle}`}>
          © 2026 Isuri Uththara Amarajeewa · Built with Next.js & Tailwind CSS
        </footer>
      </main>
    </div>
  );
}

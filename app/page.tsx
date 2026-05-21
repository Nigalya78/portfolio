"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { SVGProps, SyntheticEvent } from "react";
import { useEffect, useRef, useState } from "react";
type ProjectCategory = "All" | "AI" | "Web" | "Systems" | "Hardware";

type SocialLink = {
  label: string;
  href: string;
  icon: "linkedin" | "github" | "email";
};

type SkillGroup = {
  title: string;
  subtitle: string;
  accent: string;
  progress: number;
  items: string[];
};

type TimelineItem = {
  title: string;
  subtitle: string;
  period: string;
  points: string[];
  href?: string;
};

type Project = {
  title: string;
  category: ProjectCategory;
  description: string;
  techStack: string[];
  github: string;
  demo: string;
};

type EducationItem = {
  title: string;
  subtitle: string;
  period: string;
  detail: string;
};

const navigation = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  
  { href: "#contact", label: "Contact" },
];

const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nigalya-v/", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/nigalya-v", icon: "github" },
  { label: "Email", href: "mailto:727824tuad138@skct.edu.in", icon: "email" },
];

const roles = [
  "AI & Data Science Student",
  "Front-End Developer",
  "Problem Solver",
];

const techStack = ["Next.js", "React", "Tailwind CSS", "Framer Motion"];

const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    subtitle: "Languages used for logic, data handling, and application development.",
    accent: "from-cyan-400 to-blue-500",
    progress: 92,
    items: ["C++", "Java", "Python"],
  },
  {
    title: "Frontend",
    subtitle: "Interfaces crafted for responsiveness, motion, and clarity.",
    accent: "from-sky-400 to-indigo-500",
    progress: 95,
    items: ["HTML", "CSS", "JavaScript", "React.js", "Next.js"],
  },
  {
    title: "Backend",
    subtitle: "Frameworks used to connect systems, APIs, and business logic.",
    accent: "from-emerald-400 to-teal-500",
    progress: 78,
    items: ["PHP", "Spring Boot"],
  },
  {
    title: "Database",
    subtitle: "Data structures and queries used for structured persistence.",
    accent: "from-amber-400 to-orange-500",
    progress: 84,
    items: ["MySQL"],
  },
  {
    title: "Tools",
    subtitle: "Design, reporting, and productivity tools used across projects.",
    accent: "from-fuchsia-400 to-pink-500",
    progress: 88,
    items: ["VS Code", "Figma", "Canva", "PowerBI", "Excel", "Adobe Express"],
  },
  {
    title: "Soft Skills",
    subtitle: "Personal strengths that turn technical work into reliable delivery.",
    accent: "from-violet-400 to-slate-300",
    progress: 97,
    items: ["Problem Solving", "Critical Thinking", "Teamwork", "Communication", "Time Management"],
  },
];

const experience: TimelineItem[] = [
  {
    title: "Front-End Developer Intern",
    subtitle: "StaxTech",
    period: "Internship",
    points: [
      "Built a responsive To-Do List application with a clean task flow.",
      "Developed a calculator web app with polished UI interactions.",
      "Strengthened frontend development skills through real project work.",
    ],
    href: "https://drive.google.com/file/d/1i5cj9UYwt086aTuiGrT6prfN8tIj6WwA/view",
  },
  {
    title: "Freelance Project",
    subtitle: "Man n Machine",
    period: "Client Work",
    points: [
      "Designed a responsive business website tailored to brand goals.",
      "Improved user experience with clearer content structure and flow.",
      "Built using HTML, CSS, and JavaScript with a mobile-first approach.",
    ],
    href: "https://mannmachine.in/",
  },
];

const projects: Project[] = [
  {
    title: "Resume Parser",
    category: "AI",
    description: "AI internship project that extracts and structures candidate information from resumes to speed up review workflows.",
    techStack: ["Python", "NLP", "AI", "Document Parsing"],
    github: "https://github.com/nigalya-v",
    demo: "https://nigalya-v.dev/resume-parser",
  },
  {
    title: "Autocorrect System",
    category: "AI",
    description: "Context-aware spelling correction system focused on smooth, predictive text assistance.",
    techStack: ["Python", "NLP", "Language Modeling"],
    github: "https://github.com/nigalya-v",
    demo: "https://nigalya-v.dev/autocorrect",
  },
  {
    title: "SmartEye: AI Surveillance for Accident & Crime Detection",
    category: "AI",
    description: "A real-time monitoring concept for identifying incidents early and improving situational awareness.",
    techStack: ["Python", "OpenCV", "Computer Vision", "Deep Learning"],
    github: "https://github.com/nigalya-v",
    demo: "https://nigalya-v.dev/smarteye",
  },
  {
    title: "Library Management System",
    category: "Web",
    description: "A Java and MySQL driven system for issuing, return tracking, and member record management.",
    techStack: ["Java", "MySQL", "JDBC", "CRUD"],
    github: "https://github.com/nigalya-v",
    demo: "https://nigalya-v.dev/library-management",
  },
  {
    title: "Bluetooth Controlled Mini Air Cooler",
    category: "Hardware",
    description: "Arduino-based prototype for controlling a compact cooling unit over Bluetooth.",
    techStack: ["Arduino", "Bluetooth", "Embedded C++"],
    github: "https://github.com/nigalya-v",
    demo: "https://nigalya-v.dev/mini-air-cooler",
  },
  {
    title: "Home Automation System",
    category: "Hardware",
    description: "Smart home control prototype designed to automate connected devices with a practical interface.",
    techStack: ["IoT", "Embedded Systems", "Automation"],
    github: "https://github.com/nigalya-v",
    demo: "https://nigalya-v.dev/home-automation",
  },
];

const achievements = [
  {
    title: "200+ LeetCode Problems Solved",
    description: "Consistent problem solving practice across data structures, algorithms, and optimization patterns.",
  },
  {
    title: "1st Place in Vibe Coding Competition",
    description: "Recognized for creative execution, speed, and polished delivery under competition constraints.",
  },
];

const education: EducationItem[] = [
  {
    title: "Sri Krishna College of Technology",
    subtitle: "B.Tech Artificial Intelligence & Data Science",
    period: "2024–2028",
    detail: "CGPA: 8.51",
  },
  {
    title: "Higher Secondary",
    subtitle: "KPM Matriculation Higher Secondary School",
    period: "Schooling",
    detail: "Percentage: 92.8%",
  },
];

function renderSocialIcon(icon: SocialLink["icon"], className: string) {
  switch (icon) {
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "github":
      return <GitHubIcon className={className} />;
    case "email":
      return <MailIcon className={className} />;
    default:
      return null;
  }
}

function SectionHeading({
  kicker,
  title,
  description,
}: Readonly<{
  kicker: string;
  title: string;
  description: string;
}>) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300/80">
        {kicker}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
        {description}
      </p>
    </div>
  );
}

function LinkedInIcon(props: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.05-1.86-3.05-1.87 0-2.15 1.46-2.15 2.96v5.66H9.32V9h3.42v1.56h.05c.48-.9 1.67-1.86 3.44-1.86 3.68 0 4.36 2.42 4.36 5.56v6.19ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm-1.78 13.02h3.56V9H3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.21 24 24 23.23 24 22.28V1.72C24 .77 23.21 0 22.23 0Z" />
    </svg>
  );
}

function GitHubIcon(props: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.11.79-.25.79-.55v-2.12c-3.22.7-3.9-1.38-3.9-1.38-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.76.41-1.27.73-1.56-2.57-.3-5.27-1.29-5.27-5.75 0-1.27.45-2.31 1.2-3.12-.12-.3-.52-1.51.11-3.15 0 0 .98-.31 3.2 1.19a11.08 11.08 0 0 1 5.82 0c2.23-1.5 3.2-1.19 3.2-1.19.63 1.64.23 2.85.11 3.15.74.81 1.2 1.85 1.2 3.12 0 4.47-2.7 5.44-5.28 5.73.42.37.8 1.1.8 2.22v3.29c0 .31.2.67.8.55A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function MailIcon(props: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 6.5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z" />
      <path d="m5 7.5 7 5 7-5" />
    </svg>
  );
}

function SunIcon(props: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" />
    </svg>
  );
}

function MoonIcon(props: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M20 14.5A8.7 8.7 0 0 1 9.5 4a7.8 7.8 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

function MenuIcon(props: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon(props: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [typedRole, setTypedRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  
  const reduceMotion = useReducedMotion();

  const filteredProjects = projects.filter((project) => activeCategory === "All" || project.category === activeCategory);

  const resumeHref = "/Nigalya_V%20Resume.pdf";

  useEffect(() => {
    document.documentElement.style.colorScheme = "dark";
  }, []);

  useEffect(() => {
    if (reduceMotion || !canvasRef.current) {
      return;
    }

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    let frameId = 0;
    const particleCount = 36;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: 0.8 + Math.random() * 1.8,
      velocityX: (Math.random() - 0.5) * 0.0007,
      velocityY: (Math.random() - 0.5) * 0.0007,
      opacity: 0.25 + Math.random() * 0.45,
    }));

    const resizeCanvas = () => {
      canvas.width = globalThis.innerWidth * globalThis.devicePixelRatio;
      canvas.height = globalThis.innerHeight * globalThis.devicePixelRatio;
      canvas.style.width = `${globalThis.innerWidth}px`;
      canvas.style.height = `${globalThis.innerHeight}px`;
      context.setTransform(globalThis.devicePixelRatio, 0, 0, globalThis.devicePixelRatio, 0, 0);
    };

    const drawFrame = () => {
      context.clearRect(0, 0, globalThis.innerWidth, globalThis.innerHeight);
      context.fillStyle = "rgba(255, 255, 255, 0.85)";

      particles.forEach((particle, index) => {
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;

        if (particle.x > 1.1) particle.x = -0.1;
        if (particle.x < -0.1) particle.x = 1.1;
        if (particle.y > 1.1) particle.y = -0.1;
        if (particle.y < -0.1) particle.y = 1.1;

        const x = particle.x * globalThis.innerWidth;
        const y = particle.y * globalThis.innerHeight;

        context.beginPath();
        context.globalAlpha = particle.opacity;
        context.arc(x, y, particle.radius, 0, Math.PI * 2);
        context.fill();

        for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
          const other = particles[otherIndex];
          const otherX = other.x * globalThis.innerWidth;
          const otherY = other.y * globalThis.innerHeight;
          const distance = Math.hypot(x - otherX, y - otherY);

          if (distance < 160) {
            context.beginPath();
            context.globalAlpha = ((160 - distance) / 160) * 0.13;
            context.moveTo(x, y);
            context.lineTo(otherX, otherY);
            context.strokeStyle = "rgba(125, 211, 252, 1)";
            context.stroke();
          }
        }
      });

      context.globalAlpha = 1;
      frameId = globalThis.requestAnimationFrame(drawFrame);
    };

    resizeCanvas();
    frameId = globalThis.requestAnimationFrame(drawFrame);
    globalThis.addEventListener("resize", resizeCanvas);

    return () => {
      globalThis.cancelAnimationFrame(frameId);
      globalThis.removeEventListener("resize", resizeCanvas);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion) {
      setTypedRole(roles[0]);
      return;
    }

    const role = roles[roleIndex];
    const typingDelay = deleting ? 40 : 72;
    let pauseTimer: ReturnType<typeof globalThis.setTimeout> | undefined;

    const timer = globalThis.setTimeout(() => {
      if (!deleting && typedRole.length < role.length) {
        setTypedRole(role.slice(0, typedRole.length + 1));
        return;
      }

      if (!deleting && typedRole.length === role.length) {
        pauseTimer = globalThis.setTimeout(() => setDeleting(true), 800);
        return;
      }

      if (deleting && typedRole.length > 0) {
        setTypedRole(role.slice(0, typedRole.length - 1));
        return;
      }

      if (deleting && typedRole.length === 0) {
        setDeleting(false);
        setRoleIndex((current) => (current + 1) % roles.length);
      }
    }, typingDelay);

    return () => {
      globalThis.clearTimeout(timer);
      if (pauseTimer) {
        globalThis.clearTimeout(pauseTimer);
      }
    };
  }, [deleting, reduceMotion, roleIndex, typedRole]);

  

  const handleContactSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const readField = (fieldName: string) => {
      const value = formData.get(fieldName);
      return typeof value === "string" ? value.trim() : "";
    };

    const name = readField("name");
    const email = readField("email");
    const message = readField("message");

    const subject = encodeURIComponent(`Portfolio enquiry from ${name || "a recruiter"}`);
    const body = encodeURIComponent(`Name: ${name || "Not provided"}\nEmail: ${email || "Not provided"}\n\n${message || "Hello Nigalya, I would like to connect."}`);

    globalThis.location.href = `mailto:727824tuad138@skct.edu.in?subject=${subject}&body=${body}`;
  };

  return (
    <main className="relative overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <div className="pointer-events-none fixed inset-0 -z-30 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_32%),radial-gradient(circle_at_85%_8%,_rgba(34,197,94,0.08),_transparent_26%),radial-gradient(circle_at_50%_100%,_rgba(251,191,36,0.1),_transparent_28%),linear-gradient(180deg,var(--background),var(--background))]" />
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px] opacity-10" />

      

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--panel)]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="group flex items-center gap-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_10px_40px_rgba(8,145,178,0.25)] transition group-hover:scale-105">
              <Image
                src="/passport_size%20photo.jpg"
                alt="Nigalya V"
                width={44}
                height={44}
                className="object-cover"
                priority
              />
            </div>
            <span>
              <span className="block text-sm font-semibold tracking-[0.35em] text-cyan-200/80 uppercase">Nigalya V</span>
              <span className="block text-xs text-slate-400">AI &amp; Data Science Student</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 lg:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={resumeHref}
              download="Nigalya-V-Resume.txt"
              className="hidden rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-200/70 hover:bg-cyan-300/20 sm:inline-flex"
            >
              Download Resume
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((current) => !current)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-100 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="border-t border-white/10 bg-[var(--panel)]/95 px-4 py-4 backdrop-blur-xl lg:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-3">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={resumeHref}
                  download="Nigalya-V-Resume.pdf"
                  className="rounded-2xl border border-cyan-300/30 bg-cyan-300/10 px-4 py-3 text-sm font-medium text-cyan-100 transition hover:border-cyan-200/70 hover:bg-cyan-300/20"
                >
                  Download Resume
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <section id="home" className="relative min-h-screen overflow-hidden">
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full opacity-70" aria-hidden="true" tabIndex={-1} />

        <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-24">
          <div className="relative z-10 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.35em] text-cyan-100"
            >
              <SparkIcon className="h-4 w-4" />
              Open for internships and product teams
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.05 }}
              className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              Nigalya V
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12 }}
              className="mt-5 text-lg font-medium text-cyan-200 sm:text-xl lg:text-2xl"
            >
              <span className="inline-block min-h-[2.5rem]">
                {typedRole}
                <span className="ml-1 inline-block animate-pulse text-cyan-200">|</span>
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
            >
              Passionate engineering student focused on building impactful digital experiences and solving real-world problems through technology.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a
                href={resumeHref}
                download="Nigalya-V-Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan-100"
              >
                <DownloadIcon className="h-4 w-4" />
                Download Resume
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
              >
                View Projects
                <ArrowIcon className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200/70 hover:bg-cyan-300/20"
              >
                Contact Me
                <MailIcon className="h-4 w-4" />
              </a>
            </motion.div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.icon === "email" ? "_self" : "_blank"}
                  rel={link.icon === "email" ? undefined : "noreferrer"}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.32 + index * 0.06 }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-white"
                >
                  {renderSocialIcon(link.icon, "h-4 w-4")}
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-300">
              {techStack.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -left-8 top-10 h-28 w-28 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="absolute -right-10 bottom-10 h-32 w-32 rounded-full bg-emerald-400/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[var(--panel)]/85 p-6 shadow-[0_30px_120px_rgba(2,6,23,0.6)] backdrop-blur-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_40%)]" />
              <div className="relative space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/80">Portfolio Profile</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">B.Tech AI &amp; Data Science</h2>
                  </div>
                  <div className="relative h-24 w-20 overflow-hidden rounded-[1.5rem] border border-cyan-300/20 bg-white/5 shadow-[0_0_60px_rgba(34,211,238,0.16)] sm:h-28 sm:w-24">
                    <Image
                      src="/passport_size%20photo.jpg"
                      alt="Nigalya V portrait"
                      fill
                      priority
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Current Focus</p>
                    <p className="mt-2 text-sm leading-6 text-slate-200">
                      Building premium web interfaces, practical AI projects, and polished recruiter-ready experiences.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Education</p>
                    <p className="mt-2 text-sm leading-6 text-slate-200">Sri Krishna College of Technology</p>
                    <p className="mt-1 text-sm text-cyan-200">CGPA: 8.51</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { label: "LeetCode", value: "200+", detail: "Problems solved" },
                      { label: "Internship", value: "1", detail: "Front-end role at StaxTech" },
                      { label: "Location", value: "Coimbatore", detail: "Tamil Nadu, India" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-3xl border border-white/10 bg-slate-950/40 p-4">
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
                      <p className="mt-2 text-3xl font-semibold text-white">{item.value}</p>
                      <p className="mt-1 text-sm text-slate-300">{item.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-[1.5rem] border border-cyan-300/15 bg-cyan-300/10 p-5">
                  <p className="text-xs uppercase tracking-[0.35em] text-cyan-100/70">Tech Stack</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {techStack.map((item) => (
                      <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
          <a href="#about" className="pointer-events-auto flex flex-col items-center gap-2 text-xs uppercase tracking-[0.35em] text-slate-400 transition hover:text-cyan-200">
            <span>Scroll</span>
            <span className="flex h-11 w-6 justify-center rounded-full border border-white/15 p-1">
              <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-200" />
            </span>
          </a>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="About Me"
          title="Engineering student with a practical eye for product quality."
          description="A concise profile for recruiters and collaborators who want a quick read on capabilities, focus, and the kind of work that gets delivered."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] border border-white/10 bg-[var(--panel)]/80 p-8 shadow-[0_24px_80px_rgba(2,6,23,0.35)] backdrop-blur-xl"
          >
            <p className="text-lg leading-8 text-slate-200">
              Engineering student pursuing B.Tech in Artificial Intelligence &amp; Data Science at Sri Krishna College of Technology with a CGPA of 8.51. Passionate about web development, AI, and problem-solving. Experienced in front-end development, project building, and continuously learning modern technologies.
            </p>
            <p className="mt-6 text-sm leading-7 text-slate-400">
              The focus is on building clean interfaces, reliable user journeys, and ideas that can be demonstrated clearly in interviews and internship conversations.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { label: "Academic Focus", value: "AI + Data Science", tone: "from-cyan-400 to-sky-500" },
              { label: "Development Style", value: "Minimal and polished", tone: "from-emerald-400 to-teal-500" },
              { label: "Problem Solving", value: "Algorithms & UI", tone: "from-amber-400 to-orange-500" },
              { label: "Career Goal", value: "Software Developer", tone: "from-fuchsia-400 to-pink-500" },
            ].map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="group rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/8"
              >
                <div className={`h-1.5 w-14 rounded-full bg-gradient-to-r ${item.tone}`} />
                <p className="mt-5 text-sm uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
                <p className="mt-3 text-xl font-semibold text-white">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Skills"
          title="A structured toolkit across code, tools, and teamwork."
          description="Balanced across programming, frontend systems, practical backend knowledge, and communication skills that matter in collaborative teams."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              className="rounded-[1.75rem] border border-white/10 bg-[var(--panel)]/85 p-6 shadow-[0_20px_70px_rgba(2,6,23,0.34)] backdrop-blur-xl"
            >
              <div className={`h-1.5 w-20 rounded-full bg-gradient-to-r ${group.accent}`} />
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{group.subtitle}</p>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-cyan-100">
                  {group.progress}%
                </div>
              </div>

              <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/8">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${group.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${group.accent}`}
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Experience"
          title="Timeline of internships and client work."
          description="Relevant work that demonstrates front-end development, responsive design, and practical delivery in real environments."
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-cyan-300/70 via-white/20 to-transparent md:left-6" />
          <div className="space-y-6">
            {experience.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="relative rounded-[1.75rem] border border-white/10 bg-[var(--panel)]/85 p-6 pl-16 shadow-[0_18px_60px_rgba(2,6,23,0.3)] backdrop-blur-xl md:p-8 md:pl-20"
              >
                <span className="absolute left-[18px] top-8 h-4 w-4 rounded-full border border-cyan-300/60 bg-cyan-200 shadow-[0_0_0_8px_rgba(34,211,238,0.12)] md:left-[22px]" />
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-cyan-100">
                    {item.period}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-slate-400 hover:underline"
                    >
                      {item.subtitle}
                    </a>
                  ) : (
                    <span className="text-sm text-slate-400">{item.subtitle}</span>
                  )}
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-white">{item.title}</h3>
                <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-cyan-200" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Achievements"
          title="Signals that show momentum, consistency, and competitive proof."
          description="Short, crisp indicators of technical commitment and performance in challenge environments."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="rounded-[1.75rem] border border-white/10 bg-[var(--panel)]/85 p-7 shadow-[0_18px_60px_rgba(2,6,23,0.28)] backdrop-blur-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-100">
                <TrophyIcon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Education"
          title="Academic path grounded in AI, data, and practical execution."
          description="Education highlights arranged as a clean timeline for fast recruiter review."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {education.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="rounded-[1.75rem] border border-white/10 bg-[var(--panel)]/85 p-7 shadow-[0_18px_60px_rgba(2,6,23,0.28)] backdrop-blur-xl"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-cyan-100">
                  {item.period}
                </span>
                <span className="text-sm text-slate-400">{item.title}</span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-white">{item.subtitle}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Contact"
          title="Let’s build something clear, sharp, and useful."
          description="A simple contact form and direct links for recruiters, collaborators, and internship conversations."
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            onSubmit={handleContactSubmit}
            className="rounded-[1.75rem] border border-white/10 bg-[var(--panel)]/85 p-7 shadow-[0_18px_60px_rgba(2,6,23,0.28)] backdrop-blur-xl"
          >
            <div className="grid gap-4">
              <label className="grid gap-2 text-sm text-slate-300">
                <span>Name</span>
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
                />
              </label>

              <label className="grid gap-2 text-sm text-slate-300">
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
                />
              </label>

              <label className="grid gap-2 text-sm text-slate-300">
                <span>Message</span>
                <textarea
                  name="message"
                  rows={6}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan-100"
              >
                <MailIcon className="h-4 w-4" />
                Send Message
              </button>
            </div>
          </motion.form>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { label: "Email", value: "727824tuad138@skct.edu.in", href: "mailto:727824tuad138@skct.edu.in", icon: "email" as const },
              { label: "LinkedIn", value: "linkedin.com/in/nigalya-v", href: "https://www.linkedin.com/in/nigalya-v/", icon: "linkedin" as const },
              { label: "GitHub", value: "github.com/nigalya-v", href: "https://github.com/nigalya-v", icon: "github" as const },
              { label: "Location", value: "Coimbatore, India", href: "https://www.google.com/maps/search/Coimbatore,+India", icon: "location" as const },
            ].map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.label === "Email" ? "_self" : "_blank"}
                rel={item.label === "Email" ? undefined : "noreferrer"}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                className="rounded-[1.5rem] border border-white/10 bg-[var(--panel)]/85 p-6 shadow-[0_18px_60px_rgba(2,6,23,0.26)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-white/8"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-100">
                  {getContactIcon(item.icon)}
                </div>
                <p className="mt-5 text-sm uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
                <p className="mt-3 break-words text-lg font-medium text-white">{item.value}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[var(--panel)]/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Designed for a premium recruiter-ready first impression.</p>
          <p>Built with Next.js, React, Tailwind CSS, and Framer Motion.</p>
        </div>
      </footer>
    </main>
  );
}

function SparkIcon(props: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 2.5 13.8 8.2 19.5 10l-5.7 1.8L12 17.5l-1.8-5.7L4.5 10l5.7-1.8L12 2.5Z" />
    </svg>
  );
}

function DownloadIcon(props: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 3v10" />
      <path d="m8 10 4 4 4-4" />
      <path d="M5 19h14" />
    </svg>
  );
}

function ArrowIcon(props: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function TrophyIcon(props: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M8 4h8v3a4 4 0 0 1-8 0V4Z" />
      <path d="M6 6H4a2 2 0 0 0 2 2" />
      <path d="M18 6h2a2 2 0 0 1-2 2" />
      <path d="M12 11v3" />
      <path d="M8 20h8" />
      <path d="M9 14h6l-1 6h-4l-1-6Z" />
    </svg>
  );
}

function LocationIcon(props: Readonly<SVGProps<SVGSVGElement>>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 21s5-4.6 5-9a5 5 0 1 0-10 0c0 4.4 5 9 5 9Z" />
      <circle cx="12" cy="12" r="1.7" />
    </svg>
  );
}

function getContactIcon(icon: SocialLink["icon"] | "location") {
  switch (icon) {
    case "linkedin":
      return <LinkedInIcon className="h-5 w-5" />;
    case "github":
      return <GitHubIcon className="h-5 w-5" />;
    case "location":
      return <LocationIcon className="h-5 w-5" />;
    case "email":
    default:
      return <MailIcon className="h-5 w-5" />;
  }
}
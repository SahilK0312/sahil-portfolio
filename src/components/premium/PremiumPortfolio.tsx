import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Github,
  GitBranch,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Radio,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import {
  aboutSignals,
  aiWorkflow,
  experience,
  heroMetrics,
  heroTitles,
  personal,
  philosophy,
  projects,
  techStack,
  trustIndicators,
  type Metric,
  type ProjectCaseStudy,
  type ProjectVisual,
} from '../../data/premiumPortfolio';
import { buttonStyles, Button } from '../ui/button';
import LoadingScreen from './LoadingScreen';
import MagneticCursor from './MagneticCursor';
import SmoothScrollProvider from './SmoothScrollProvider';
import { cn } from '../../lib/utils';

const HeroScene = lazy(() => import('./HeroScene'));

type GithubUser = {
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  avatar_url: string;
  name: string | null;
  bio: string | null;
};

type GithubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
};

type GithubEvent = {
  id: string;
  type: string;
  created_at: string;
  repo: {
    name: string;
  };
};

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'GitHub', href: '#github' },
  { label: 'AI', href: '#ai-workflow' },
  { label: 'Contact', href: '#contact' },
];

const fetchJson = async <T,>(url: string): Promise<T> => {
  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
};

const useGithubProfile = () =>
  useQuery({
    queryKey: ['github-profile', 'SahilK0312'],
    queryFn: async () => {
      const [user, repos, events] = await Promise.all([
        fetchJson<GithubUser>('https://api.github.com/users/SahilK0312'),
        fetchJson<GithubRepo[]>('https://api.github.com/users/SahilK0312/repos?per_page=100&sort=updated'),
        fetchJson<GithubEvent[]>('https://api.github.com/users/SahilK0312/events/public?per_page=100'),
      ]);

      return {
        user,
        repos: repos.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()),
        events,
      };
    },
    staleTime: 1000 * 60 * 15,
  });

const fallbackRepos: GithubRepo[] = [
  {
    id: 1,
    name: 'toasty_ui',
    html_url: 'https://github.com/SahilK0312/toasty_ui',
    description: 'Flutter UI package focused on reusable toast notification experiences.',
    language: 'Dart',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 2,
    name: 'SahilK0312',
    html_url: personal.github,
    description: 'GitHub profile and production mobile engineering summary.',
    language: 'Markdown',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
];

const useGsapReveals = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 42, filter: 'blur(10px)' },
          {
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 84%',
            },
          },
        );
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return rootRef;
};

const ActionLink = ({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className,
  download,
}: {
  href: string;
  children: ReactNode;
  variant?: Parameters<typeof buttonStyles>[0]['variant'];
  size?: Parameters<typeof buttonStyles>[0]['size'];
  className?: string;
  download?: boolean;
}) => {
  const isExternal = href.startsWith('http');

  return (
    <a
      href={href}
      className={buttonStyles({ variant, size, className })}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      download={download}
      data-cursor="magnetic"
    >
      {children}
    </a>
  );
};

const CountUp = ({ metric, className }: { metric: Metric; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;

    const duration = 1250;
    const start = performance.now();
    let frame = 0;

    const tick = (time: number) => {
      const progress = Math.min(1, (time - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(metric.value * eased);

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, metric.value]);

  return (
    <span ref={ref} className={className}>
      {display.toFixed(metric.decimals ?? 0)}
      {metric.suffix}
    </span>
  );
};

const SectionLabel = ({
  eyebrow,
  title,
  text,
  icon,
}: {
  eyebrow: string;
  title: string;
  text: string;
  icon: ReactNode;
}) => (
  <div className="mx-auto mb-12 max-w-3xl text-center" data-reveal>
    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-4 py-2 text-xs font-semibold uppercase text-cyan-100">
      {icon}
      {eyebrow}
    </div>
    <h2 className="font-display text-3xl font-black text-white md:text-5xl">{title}</h2>
    <p className="mt-5 text-base leading-8 text-slate-300">{text}</p>
  </div>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-[120] px-4 pt-4"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="portfolio-nav mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[#0a0e17]/70 px-3 py-3 shadow-2xl shadow-black/30 backdrop-blur-2xl md:px-5">
        <a href="#home" className="flex items-center gap-3" data-cursor="magnetic">
          <span className="grid size-10 place-items-center rounded-full bg-cyan-300 text-sm font-black text-slate-950">
            SK
          </span>
          <span className="hidden text-sm font-semibold text-white sm:block">Sahil Khatri</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-xs font-semibold uppercase text-slate-400 transition hover:bg-white/[0.07] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <ActionLink href={personal.github} variant="ghost" size="sm">
            <Github size={16} />
            GitHub
          </ActionLink>
          <ActionLink href="#contact" size="sm">
            Start
            <ArrowUpRight size={16} />
          </ActionLink>
        </div>

        <Button
          variant="secondary"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </Button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[160] bg-[#0a0e17]/95 p-6 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex justify-end">
              <Button variant="secondary" size="icon" onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={20} />
              </Button>
            </div>
            <div className="mt-20 flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-white/10 py-5 font-display text-3xl font-black text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

const MetricCard = ({ metric }: { metric: Metric }) => (
  <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur-xl transition duration-300 hover:border-cyan-300/40">
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent opacity-0 transition group-hover:opacity-100" />
    <CountUp metric={metric} className="font-display text-3xl font-black text-white" />
    <p className="mt-1 text-sm font-semibold text-cyan-100">{metric.label}</p>
    <p className="mt-2 text-xs leading-5 text-slate-400">{metric.detail}</p>
  </div>
);

const HeroSection = () => {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTitleIndex((current) => (current + 1) % heroTitles.length);
    }, 2200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-32">
      <div className="absolute inset-0 hero-grid opacity-70" />
      <div className="absolute inset-0 premium-noise opacity-35" />
      <div className="light-beam left-[12%] top-[18%]" />
      <div className="light-beam right-[12%] top-[8%] rotate-12 opacity-60" />

      <div className="hero-layout relative z-10 mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-12 px-5 pb-20 md:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <motion.div
          className="min-w-0"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase text-cyan-100 backdrop-blur-xl">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan-300 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan-200" />
            </span>
            Available for senior mobile engineering
          </div>

          <p className="mb-4 text-lg font-medium text-slate-300">Hello, I&apos;m</p>
          <h1 className="font-display text-4xl font-black text-white sm:text-5xl md:text-7xl lg:text-8xl">SAHIL KHATRI</h1>

          <div className="mt-6 h-12 overflow-hidden md:h-14">
            <AnimatePresence mode="wait">
              <motion.p
                key={heroTitles[titleIndex]}
                className="text-2xl font-bold text-gradient md:text-4xl"
                initial={{ y: 28, opacity: 0, filter: 'blur(8px)' }}
                animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                exit={{ y: -28, opacity: 0, filter: 'blur(8px)' }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              >
                {heroTitles[titleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            I build production-grade Flutter apps with clean architecture, realtime systems, streaming workflows,
            high-performance UI, and AI-assisted engineering discipline.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <ActionLink href="#projects" size="lg" className="w-full sm:w-auto">
              View Case Studies
              <ArrowUpRight size={18} />
            </ActionLink>
            <ActionLink href="#contact" variant="secondary" size="lg" className="w-full sm:w-auto">
              Build With Sahil
              <Send size={18} />
            </ActionLink>
          </div>

          <div className="hero-metrics mt-10 grid grid-cols-1 gap-3 min-[430px]:grid-cols-2 lg:grid-cols-5">
            {heroMetrics.map((metric) => (
              <MetricCard key={metric.label} metric={metric} />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative min-h-[560px]"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 z-0 rounded-[2rem] border border-cyan-300/10 bg-white/[0.025] backdrop-blur-sm" />
          <Suspense
            fallback={
              <div className="grid h-[560px] place-items-center text-sm font-semibold uppercase text-cyan-100/70">
                Loading 3D system
              </div>
            }
          >
            <HeroScene />
          </Suspense>
          <div className="pointer-events-none absolute left-5 top-8 z-20 rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-xs text-slate-300 backdrop-blur-xl">
            <div className="mb-2 flex items-center gap-2 text-cyan-100">
              <Radio size={15} />
              Firebase realtime node
            </div>
            <div className="h-1.5 w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-cyan-300"
                animate={{ x: ['-100%', '120%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
          <div className="pointer-events-none absolute bottom-8 right-5 z-20 rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-xs text-slate-300 backdrop-blur-xl">
            <Code2 size={16} className="mb-2 text-fuchsia-200" />
            <code>stream.listen((event) =&gt; rebuildLess())</code>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const AboutSection = () => (
  <section id="about" className="section-shell">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.82fr_1.18fr] lg:px-8">
      <div data-reveal>
        <div className="sticky top-28">
          <p className="mb-4 text-xs font-semibold uppercase text-cyan-200">About Sahil</p>
          <h2 className="font-display text-3xl font-black text-white md:text-5xl">
            Mobile systems built with product urgency and architecture patience.
          </h2>
        </div>
      </div>
      <div className="space-y-6">
        <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl md:p-8" data-reveal>
          <p className="text-lg leading-9 text-slate-200">
            Sahil is a senior Flutter developer with 3.5+ years of experience turning mobile product ideas into
            scalable, backend-integrated, production-ready applications. His strongest work sits where polished UI,
            realtime state, API architecture, and practical release discipline meet.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {aboutSignals.map((signal, index) => (
            <motion.div
              key={signal}
              className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 backdrop-blur-xl"
              data-reveal
              whileHover={{ y: -6, rotateX: 2, rotateY: index % 2 ? -2 : 2 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <div className="mb-5 grid size-11 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                {[<Smartphone size={20} />, <Database size={20} />, <Radio size={20} />, <BrainCircuit size={20} />][index]}
              </div>
              <h3 className="text-lg font-bold text-white">{signal}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Practical engineering choices for apps that need to feel fast, stay maintainable, and survive real usage.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const PhilosophySection = () => {
  const icons = [Zap, Layers3, Cpu, Radio, ShieldCheck, BrainCircuit];

  return (
    <section id="philosophy" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionLabel
          eyebrow="Engineering Philosophy"
          title="Built like serious mobile infrastructure."
          text="Each principle is part of how Sahil turns Flutter interfaces into reliable, scalable product systems."
          icon={<Sparkles size={16} />}
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {philosophy.map((item, index) => {
            const Icon = icons[index];
            return (
              <motion.article
                key={item.title}
                className="group relative min-h-[260px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl"
                data-reveal
                whileHover={{ y: -8, rotateX: 2, rotateY: index % 2 ? -2 : 2 }}
                transition={{ type: 'spring', stiffness: 250, damping: 24 }}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="mb-8 flex items-start justify-between">
                  <div className="grid size-12 place-items-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
                    <Icon size={22} />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-slate-300">
                    {item.signal}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">{item.desc}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const ExperienceSection = () => (
  <section id="experience" className="section-shell">
    <div className="mx-auto max-w-6xl px-5 lg:px-8">
      <SectionLabel
        eyebrow="Experience Timeline"
        title="From trainee momentum to senior mobile ownership."
        text="A career path shaped by production apps, realtime modules, CRM systems, streaming features, and architecture decisions."
        icon={<BriefcaseBusiness size={16} />}
      />

      <div className="relative">
        <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-300 via-fuchsia-300/50 to-transparent md:block" />
        <div className="space-y-8">
          {experience.map((item, index) => (
            <article key={item.company} className="relative md:pl-16" data-reveal>
              <div className="absolute left-[14px] top-8 hidden size-4 rounded-full border border-cyan-200 bg-[#0a0e17] shadow-[0_0_28px_rgba(34,211,238,0.75)] md:block" />
              <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase text-cyan-200">0{index + 1} / {item.company}</p>
                    <h3 className="mt-2 text-2xl font-black text-white">{item.role}</h3>
                  </div>
                  <span className="w-fit rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-4 py-2 text-xs font-semibold text-cyan-100">
                    {item.period}
                  </span>
                </div>
                <p className="mt-5 text-base leading-8 text-slate-300">{item.impact}</p>
                <div className="mt-6 grid gap-3 md:grid-cols-3">
                  {item.achievements.map((achievement) => (
                    <div key={achievement} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4 text-sm leading-6 text-slate-300">
                      {achievement}
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.stack.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-semibold text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const ProjectVisualPreview = ({ type, accent: _accent }: { type: ProjectVisual; accent: string }) => {
  const bars = [58, 86, 42, 74, 66, 48, 92];

  if (type === 'karuna') {
    return (
      <div className="project-visual group/visual relative flex items-center justify-center p-8">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-fuchsia-500/10 opacity-30" />
        <div className="relative z-10 w-full max-w-[260px] aspect-[9/18] rounded-[2.5rem] border-[6px] border-slate-900 bg-[#05070a] shadow-2xl overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-6 bg-slate-900 flex items-center justify-center">
            <div className="w-16 h-4 rounded-full bg-black" />
          </div>
          <div className="p-4 pt-8">
            <div className="live-pill mb-4 scale-90 origin-left"><span /> LIVE SEVA</div>
            <div className="w-full aspect-square rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] flex items-center justify-center relative overflow-hidden mb-4">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-from)_0%,transparent_70%)] from-cyan-500/20" />
               <div className="size-20 rounded-full border-2 border-cyan-300/40 animate-pulse flex items-center justify-center">
                  <div className="size-14 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 opacity-80" />
               </div>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full rounded-full bg-white/10" />
              <div className="h-2 w-3/4 rounded-full bg-white/10" />
            </div>
          </div>
          <div className="absolute bottom-4 inset-x-4">
             <div className="donation-card relative translate-y-0 bottom-0 right-0 w-full bg-white/5 border-white/10 backdrop-blur-md">
                <span>Donation pulse</span>
                <strong className="text-cyan-300">+27%</strong>
             </div>
          </div>
        </div>
        <div className="absolute right-[10%] bottom-[15%] size-12 rounded-full bg-cyan-400/20 blur-2xl animate-pulse" />
      </div>
    );
  }

  if (type === 'makanify') {
    return (
      <div className="project-visual group/visual relative flex flex-col justify-end p-8">
        <div className="absolute inset-0 bg-[#080c14]" />
        <div className="absolute inset-0 opacity-20 bg-[grid-white/[0.02]] bg-[size:32px_32px]" />
        
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-4">
            <div className="h-10 w-40 rounded-xl bg-white/5 border border-white/10" />
            <div className="size-10 rounded-xl bg-white/5 border border-white/10 ml-auto" />
          </div>
          
          <div className="grid grid-cols-7 items-end gap-2 h-32 px-2">
            {bars.map((height, i) => (
              <motion.div
                key={i}
                className="w-full rounded-t-lg bg-gradient-to-t from-cyan-500 to-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="h-20 rounded-2xl bg-white/5 border border-white/10 p-3">
              <div className="h-2 w-12 rounded-full bg-cyan-300/30 mb-2" />
              <div className="h-4 w-20 rounded-full bg-white/10" />
            </div>
            <div className="h-20 rounded-2xl bg-white/5 border border-white/10 p-3">
              <div className="h-2 w-12 rounded-full bg-fuchsia-300/30 mb-2" />
              <div className="h-4 w-20 rounded-full bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'vista') {
    return (
      <div className="project-visual group/visual relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-slate-950" />
        <div className="absolute top-[-10%] right-[-10%] size-64 rounded-full bg-fuchsia-500/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] size-64 rounded-full bg-cyan-500/10 blur-[100px]" />
        
        <div className="relative z-10 flex gap-4 rotate-[-12deg] scale-110">
          <div className="w-40 h-72 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-sm relative overflow-hidden shadow-2xl">
             <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end gap-2">
                <div className="h-1.5 w-full rounded-full bg-white/20" />
                <div className="h-1.5 w-2/3 rounded-full bg-white/20" />
             </div>
          </div>
          <div className="w-40 h-72 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-sm relative overflow-hidden mt-12 shadow-2xl">
             <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end gap-2">
                <div className="h-1.5 w-full rounded-full bg-white/20" />
                <div className="h-1.5 w-2/3 rounded-full bg-white/20" />
             </div>
          </div>
        </div>

        <motion.div 
          className="absolute z-20 left-10 bottom-16 bg-cyan-500/90 text-slate-950 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-xl"
          animate={{ x: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          Socket Connected
        </motion.div>
      </div>
    );
  }

  if (type === 'pawrpose') {
    return (
      <div className="project-visual group/visual relative flex items-center justify-center p-12">
        <div className="absolute inset-0 bg-[#05070a]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,114,182,0.1)_0%,transparent_70%)]" />
        
        <div className="relative z-10 w-full max-w-sm aspect-video rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-2xl p-6 overflow-hidden">
          <div className="flex items-center gap-3 mb-6">
            <div className="size-10 rounded-2xl bg-fuchsia-500/20 flex items-center justify-center">
              <BrainCircuit size={20} className="text-fuchsia-300" />
            </div>
            <div>
              <div className="h-3 w-24 rounded-full bg-white/10 mb-1" />
              <div className="h-2 w-16 rounded-full bg-white/5" />
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="h-1 w-full rounded-full bg-white/5 relative overflow-hidden">
                 <motion.div 
                   className="absolute inset-y-0 left-0 bg-fuchsia-500" 
                   initial={{ width: 0 }}
                   animate={{ width: "65%" }}
                   transition={{ duration: 2, repeat: Infinity }}
                 />
              </div>
              <span className="text-[10px] font-bold text-fuchsia-300">Calm</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-1 w-full rounded-full bg-white/5 relative overflow-hidden">
                 <motion.div 
                   className="absolute inset-y-0 left-0 bg-cyan-500" 
                   initial={{ width: 0 }}
                   animate={{ width: "85%" }}
                   transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                 />
              </div>
              <span className="text-[10px] font-bold text-cyan-300">Active</span>
            </div>
          </div>
          
          <div className="absolute -right-8 -bottom-8 size-32 bg-fuchsia-500/10 blur-3xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual group/visual relative flex flex-col items-center justify-center p-8">
      <div className="absolute inset-0 bg-[#0a0e17]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.08)_0%,transparent_70%)]" />
      
      <div className="relative z-10 w-full max-w-md bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
         <div className="border-b border-white/10 p-4 flex items-center gap-3">
            <div className="size-3 rounded-full bg-red-500/40" />
            <div className="size-3 rounded-full bg-amber-500/40" />
            <div className="size-3 rounded-full bg-emerald-500/40" />
            <div className="h-4 w-32 rounded-full bg-white/5 ml-4" />
         </div>
         <div className="p-6 space-y-6">
            <div className="flex gap-4">
               <div className="size-16 rounded-2xl bg-white/5 border border-white/10 shrink-0" />
               <div className="space-y-3 w-full">
                  <div className="h-3 w-1/2 rounded-full bg-white/10" />
                  <div className="h-2 w-full rounded-full bg-white/5" />
                  <div className="h-2 w-3/4 rounded-full bg-white/5" />
               </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="h-24 rounded-xl border border-white/5 bg-white/[0.02]" />
               <div className="h-24 rounded-xl border border-white/5 bg-white/[0.02]" />
            </div>
         </div>
      </div>
    </div>
  );
};


const ProjectModal = ({
  project,
  onClose,
}: {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}) => {
  useEffect(() => {
    if (!project) return undefined;

    const original = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = original;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="fixed inset-0 z-[220] overflow-y-auto bg-[#05070d]/90 p-4 backdrop-blur-2xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button className="fixed inset-0 cursor-default" aria-label="Close project case study" onClick={onClose} />
          <motion.article
            className="relative mx-auto my-8 max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0a0e17] shadow-2xl shadow-black/60"
            initial={{ y: 80, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 50, scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-0 premium-noise opacity-30" />
            <div className="relative grid gap-0 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="min-h-[420px] border-b border-white/10 bg-white/[0.035] p-6 lg:border-b-0 lg:border-r lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase text-cyan-100">
                    {project.category}
                  </span>
                  <Button variant="secondary" size="icon" onClick={onClose} aria-label="Close project">
                    <X size={18} />
                  </Button>
                </div>
                <div className="mt-8">
                  <ProjectVisualPreview type={project.visual} accent={project.accent} />
                </div>
              </div>

              <div className="p-6 md:p-8">
                <p className="text-sm font-semibold uppercase text-cyan-200">{project.theme}</p>
                <h3 className="mt-3 font-display text-4xl font-black text-white md:text-5xl">{project.title}</h3>
                <p className="mt-5 text-base leading-8 text-slate-300">{project.intro}</p>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                      <strong className="font-display text-2xl text-white">
                        {metric.value}
                        {metric.suffix}
                      </strong>
                      <p className="mt-1 text-xs font-semibold text-cyan-100">{metric.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-bold uppercase text-white">Problem</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{project.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase text-white">Solution</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{project.solution}</p>
                  </div>
                </div>

                <div className="mt-8 grid gap-5 lg:grid-cols-3">
                  {[
                    ['Architecture', project.architecture],
                    ['Optimization', project.optimizations],
                    ['Business Impact', project.impact],
                  ].map(([title, items]) => (
                    <div key={title as string} className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                      <h4 className="text-sm font-bold uppercase text-cyan-100">{title as string}</h4>
                      <div className="mt-4 space-y-3">
                        {(items as string[]).map((item) => (
                          <p key={item} className="text-sm leading-6 text-slate-400">{item}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {project.stack.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-semibold text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ActionLink href={project.link}>
                    Open Original Link
                    <ExternalLink size={17} />
                  </ActionLink>
                  {project.github && (
                    <ActionLink href={project.github} variant="secondary">
                      GitHub Context
                      <Github size={17} />
                    </ActionLink>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const ProjectsSection = () => {
  const [active, setActive] = useState<ProjectCaseStudy>(projects[0]);
  const [selected, setSelected] = useState<ProjectCaseStudy | null>(null);

  return (
    <section id="projects" className="section-shell overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionLabel
          eyebrow="Featured Projects"
          title="Interactive case studies for serious mobile systems."
          text="Each project has its own product physics: live sessions, CRM dashboards, video performance, AI insights, and healthcare data flows."
          icon={<Activity size={16} />}
        />

        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="space-y-4" data-reveal>
            {projects.map((project) => (
              <button
                key={project.slug}
                className={cn(
                  'group w-full relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500',
                  active.slug === project.slug
                    ? 'border-cyan-300/40 bg-cyan-300/[0.08] shadow-[0_20px_50px_rgba(34,211,238,0.12)] scale-[1.02] z-10'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05] grayscale hover:grayscale-0 opacity-70 hover:opacity-100',
                )}
                onClick={() => setActive(project)}
                data-cursor="magnetic"
              >
                {active.slug === project.slug && (
                  <motion.div
                    layoutId="active-indicator"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-300/10 to-transparent pointer-events-none"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div>
                    <p className={cn(
                      "text-[10px] font-black uppercase tracking-widest transition-colors duration-300",
                      active.slug === project.slug ? "text-cyan-300" : "text-slate-500"
                    )}>
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 text-xl font-black text-white tracking-tight">{project.title}</h3>
                  </div>
                  <ArrowUpRight className={cn(
                    "transition-all duration-300",
                    active.slug === project.slug ? "text-cyan-300 scale-110" : "text-slate-600 group-hover:text-slate-400"
                  )} size={20} />
                </div>
                <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-slate-400 group-hover:text-slate-300 transition-colors">
                  {project.theme}
                </p>
              </button>
            ))}
          </div>

          <motion.div
            key={active.slug}
            className="relative flex flex-col rounded-[2.5rem] border border-white/10 bg-[#0a0e17]/80 backdrop-blur-3xl overflow-hidden shadow-2xl"
            data-reveal
            initial={{ opacity: 0, x: 20, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-0 premium-noise opacity-20" />
            <div className="absolute -top-24 -right-24 size-64 bg-cyan-500/10 blur-[100px] rounded-full" />
            
            <div className="grid h-full lg:grid-rows-[auto_1fr]">
              <div className="relative aspect-video lg:aspect-auto lg:h-[420px]">
                <ProjectVisualPreview type={active.visual} accent={active.accent} />
              </div>
              
              <div className="relative p-6 md:p-10 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                   <span className="px-3 py-1 rounded-full border border-cyan-300/20 bg-cyan-300/5 text-[10px] font-black uppercase tracking-widest text-cyan-200">
                      {active.category}
                   </span>
                   <div className="h-px flex-1 bg-white/10" />
                </div>
                
                <h3 className="font-display text-4xl md:text-5xl font-black text-white tracking-tighter italic">
                  {active.title}
                </h3>
                
                <p className="mt-6 text-lg leading-relaxed text-slate-300 font-medium max-w-2xl">
                  {active.solution}
                </p>
                
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {active.stack.map((tag) => (
                    <span key={tag} className="px-3.5 py-1.5 rounded-xl border border-white/10 bg-white/[0.03] text-[11px] font-bold text-slate-300 hover:border-white/20 hover:text-white transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="mt-auto pt-10 flex flex-col gap-4 sm:flex-row">
                  <Button 
                    onClick={() => setSelected(active)} 
                    size="lg" 
                    className="flex-1 sm:flex-none bg-cyan-400 text-slate-950 hover:bg-cyan-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]"
                    data-cursor="magnetic"
                  >
                    Explore Case Study
                    <ArrowUpRight size={20} />
                  </Button>
                  <ActionLink 
                    href={active.link} 
                    variant="outline" 
                    size="lg"
                    className="flex-1 sm:flex-none border-white/10 hover:bg-white/5"
                  >
                    Live Preview
                    <ExternalLink size={20} />
                  </ActionLink>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

const TechStackSection = () => {
  const positions = useMemo(
    () =>
      techStack.map((_, index) => {
        const angle = (index / techStack.length) * Math.PI * 2;
        return {
          left: 50 + Math.cos(angle) * 38,
          top: 50 + Math.sin(angle) * 34,
          delay: index * 0.08,
        };
      }),
    [],
  );

  return (
    <section id="stack" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionLabel
          eyebrow="Technology Stack"
          title="A mobile architecture toolkit with realtime depth."
          text="The stack blends Flutter craft, backend integration, streaming, state management, and modern frontend fluency."
          icon={<Cpu size={16} />}
        />

        <div className="relative mx-auto min-h-[580px] max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl" data-reveal>
          <div className="absolute inset-0 tech-radar" />
          <div className="absolute left-1/2 top-1/2 z-10 grid size-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cyan-300/30 bg-[#0a0e17] text-center shadow-[0_0_70px_rgba(34,211,238,0.24)]">
            <div>
              <Smartphone className="mx-auto mb-2 text-cyan-200" />
              <p className="text-sm font-black uppercase text-white">Flutter Core</p>
            </div>
          </div>

          {techStack.map((tech, index) => (
            <motion.div
              key={tech}
              className="absolute z-20 rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm font-semibold text-slate-200 shadow-xl backdrop-blur-xl"
              style={{ left: `${positions[index].left}%`, top: `${positions[index].top}%`, transform: 'translate(-50%, -50%)' }}
              animate={{ y: [-6, 8, -6] }}
              transition={{ duration: 3 + (index % 4) * 0.3, repeat: Infinity, delay: positions[index].delay, ease: 'easeInOut' }}
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GithubSection = () => {
  const { data, isError, isLoading } = useGithubProfile();
  const user = data?.user;
  const repos = data?.repos.length ? data.repos : fallbackRepos;
  const events = data?.events ?? [];

  const languageUsage = useMemo(() => {
    const totals = repos.reduce<Record<string, number>>((acc, repo) => {
      const language = repo.language ?? 'Private work';
      acc[language] = (acc[language] ?? 0) + repo.stargazers_count + repo.forks_count + 1;
      return acc;
    }, {});
    const total = Object.values(totals).reduce((sum, value) => sum + value, 0);
    return Object.entries(totals).map(([language, value]) => ({
      language,
      value,
      percent: Math.max(12, Math.round((value / total) * 100)),
    }));
  }, [repos]);

  const contributionCells = useMemo(() => {
    const eventMap = new Map<string, number>();
    events.forEach((event) => {
      const key = event.created_at.slice(0, 10);
      eventMap.set(key, (eventMap.get(key) ?? 0) + 1);
    });

    return Array.from({ length: 84 }, (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (83 - index));
      const key = date.toISOString().slice(0, 10);
      const fallback = index % 13 === 0 ? 3 : index % 7 === 0 ? 2 : index % 5 === 0 ? 1 : 0;
      return { key, count: eventMap.get(key) ?? fallback };
    });
  }, [events]);

  return (
    <section id="github" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionLabel
          eyebrow="GitHub Integration"
          title="Live public profile signal with private-work context."
          text="The public API powers repo cards and activity visuals, while the profile notes that most production client work is private."
          icon={<Github size={16} />}
        />

        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl" data-reveal>
            <div className="flex items-center gap-4">
              <img
                src={user?.avatar_url ?? 'https://avatars.githubusercontent.com/u/0?v=4'}
                alt="Sahil Khatri GitHub avatar"
                className="size-16 rounded-2xl border border-white/10 bg-slate-900 object-cover"
              />
              <div>
                <h3 className="text-2xl font-black text-white">{user?.name ?? 'SAHIL KHATRI'}</h3>
                <a href={user?.html_url ?? personal.github} target="_blank" rel="noreferrer" className="text-sm text-cyan-200">
                  github.com/SahilK0312
                </a>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-slate-300">
              {user?.bio ??
                'Flutter Developer building scalable mobile apps, admin panels, and backend-integrated business platforms.'}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                ['Repos', user?.public_repos ?? 2],
                ['Followers', user?.followers ?? 0],
                ['Following', user?.following ?? 0],
              ].map(([label, value]) => (
                <div key={label as string} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  <strong className="font-display text-2xl text-white">{value}</strong>
                  <p className="mt-1 text-xs font-semibold uppercase text-slate-400">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                <GitBranch size={16} className="text-cyan-200" />
                Public contribution heatmap
              </div>
              <div className="grid grid-cols-12 gap-1">
                {contributionCells.map((cell) => (
                  <span
                    key={cell.key}
                    title={`${cell.key}: ${cell.count} public events`}
                    className={cn(
                      'aspect-square rounded-[4px] border border-white/[0.03]',
                      cell.count === 0 && 'bg-white/[0.045]',
                      cell.count === 1 && 'bg-cyan-300/25',
                      cell.count === 2 && 'bg-cyan-300/45',
                      cell.count >= 3 && 'bg-cyan-200/80',
                    )}
                  />
                ))}
              </div>
            </div>

            {isError && (
              <p className="mt-5 rounded-2xl border border-amber-300/20 bg-amber-300/10 p-4 text-sm text-amber-100">
                GitHub API fallback is active. Public links remain available.
              </p>
            )}
          </div>

          <div className="space-y-5">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl" data-reveal>
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl font-black text-white">Repositories</h3>
                <span className="text-xs font-semibold uppercase text-slate-400">{isLoading ? 'Syncing' : 'Live'}</span>
              </div>
              <div className="grid gap-3">
                {repos.slice(0, 4).map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-2xl border border-white/10 bg-slate-950/55 p-4 transition hover:border-cyan-300/30 hover:bg-slate-900/80"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-bold text-white group-hover:text-cyan-100">{repo.name}</h4>
                        <p className="mt-2 text-sm leading-6 text-slate-400">{repo.description ?? 'Public repository from SahilK0312.'}</p>
                      </div>
                      <ExternalLink size={17} className="shrink-0 text-slate-500 group-hover:text-cyan-200" />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-400">
                      <span>{repo.language ?? 'Code'}</span>
                      <span>Stars {repo.stargazers_count}</span>
                      <span>Forks {repo.forks_count}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl" data-reveal>
              <h3 className="mb-5 text-xl font-black text-white">Language Usage</h3>
              <div className="space-y-4">
                {languageUsage.map((item) => (
                  <div key={item.language}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-semibold text-slate-200">{item.language}</span>
                      <span className="text-slate-500">{item.percent}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-teal-300 via-cyan-300 to-fuchsia-300"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AIWorkflowSection = () => (
  <section id="ai-workflow" className="section-shell">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionLabel
        eyebrow="AI Workflow"
        title="AI-assisted engineering, senior-led decisions."
        text="Sahil uses AI tools to accelerate exploration and implementation while keeping architecture, quality, and product judgment human."
        icon={<BrainCircuit size={16} />}
      />

      <div className="relative grid gap-5 lg:grid-cols-4" data-reveal>
        {aiWorkflow.map((item, index) => (
          <motion.article
            key={item.tool}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl"
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <div className="mb-10 flex items-center justify-between">
              <div className="grid size-12 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                <BrainCircuit size={21} />
              </div>
              <span className="font-display text-4xl font-black text-white/10">0{index + 1}</span>
            </div>
            <h3 className="text-2xl font-black text-white">{item.tool}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-400">{item.role}</p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

const TrustSection = () => (
  <section className="section-shell">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <div className="overflow-hidden border-y border-white/10 py-6" data-reveal>
        <motion.div
          className="flex min-w-max gap-8 text-sm font-semibold uppercase text-slate-300"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        >
          {[...trustIndicators, ...trustIndicators, ...trustIndicators].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-3 whitespace-nowrap">
              <span className="size-1.5 rounded-full bg-cyan-300" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-4">
        {heroMetrics.slice(1).map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </div>
    </div>
  </section>
);

const ContactSection = () => (
  <section id="contact" className="relative overflow-hidden py-28">
    <div className="absolute inset-0 contact-field" />
    <div className="relative mx-auto max-w-5xl px-5 text-center lg:px-8" data-reveal>
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-4 py-2 text-xs font-semibold uppercase text-cyan-100">
        <Sparkles size={16} />
        Contact
      </div>
      <h2 className="font-display text-4xl font-black text-white md:text-6xl">
        Let&apos;s Build Something Extraordinary.
      </h2>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
        Bring Sahil into your Flutter app, realtime workflow, CRM platform, streaming product, or mobile architecture challenge.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <ActionLink href={`mailto:${personal.email}`} size="lg">
          <Mail size={18} />
          Email Sahil
        </ActionLink>
        <ActionLink href={personal.linkedin} variant="secondary" size="lg">
          <Linkedin size={18} />
          LinkedIn
        </ActionLink>
        <ActionLink href={personal.github} variant="secondary" size="lg">
          <Github size={18} />
          GitHub
        </ActionLink>
        <ActionLink href={personal.resume} variant="outline" size="lg" download>
          <Download size={18} />
          Resume
        </ActionLink>
      </div>

      <div className="mx-auto mt-12 grid max-w-3xl gap-4 md:grid-cols-3">
        {[
          [Mail, personal.email],
          [Phone, personal.phone],
          [MapPin, personal.location],
        ].map(([Icon, label]) => {
          const ContactIcon = Icon as typeof Mail;
          return (
            <div key={label as string} className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 text-left backdrop-blur-xl">
              <ContactIcon size={18} className="mb-4 text-cyan-200" />
              <p className="break-words text-sm font-semibold text-slate-200">{label as string}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const Seo = () => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personal.name,
    jobTitle: 'Senior Flutter Developer / Mobile Engineer',
    url: 'https://sahilkhatri.dev',
    email: personal.email,
    telephone: personal.phone,
    sameAs: [personal.github, personal.linkedin],
    knowsAbout: ['Flutter', 'Dart', 'Firebase', 'Realtime Systems', 'Mobile Architecture', 'React', 'TypeScript'],
  };

  return (
    <Helmet>
      <title>Sahil Khatri - Senior Flutter Developer & Mobile Engineer</title>
      <meta
        name="description"
        content="Premium portfolio of Sahil Khatri, a Senior Flutter Developer and Mobile Engineer specializing in realtime systems, clean architecture, enterprise apps, and performance optimization."
      />
      <meta name="robots" content="index, follow" />
      <meta property="og:title" content="Sahil Khatri - Senior Flutter Developer" />
      <meta
        property="og:description"
        content="Flutter architecture, realtime systems, high-performance mobile apps, and AI-assisted engineering workflow."
      />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://sahilkhatri.dev" />
      <meta property="og:image" content="https://sahilkhatri.dev/og-image.png" />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="canonical" href="https://sahilkhatri.dev" />
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
};

const PremiumPortfolio = () => {
  const [loaded, setLoaded] = useState(() => new URLSearchParams(window.location.search).has('skipLoader'));
  const rootRef = useGsapReveals();

  return (
    <SmoothScrollProvider>
      <Seo />
      <MagneticCursor />
      <AnimatePresence>{!loaded && <LoadingScreen key="loader" onComplete={() => setLoaded(true)} />}</AnimatePresence>

      <div ref={rootRef} className="relative min-h-screen overflow-x-hidden bg-[#0a0e17] text-white selection:bg-cyan-300/25">
        <div className="fixed inset-0 pointer-events-none bg-[linear-gradient(125deg,rgba(10,14,23,0.98),rgba(8,18,31,0.96)_45%,rgba(19,14,33,0.94))]" />
        <div className="fixed inset-0 pointer-events-none ambient-field" />
        <Navbar />

        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <PhilosophySection />
          <ExperienceSection />
          <ProjectsSection />
          <TechStackSection />
          <GithubSection />
          <AIWorkflowSection />
          <TrustSection />
          <ContactSection />
        </main>

        <footer className="relative z-10 border-t border-white/10 px-5 py-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
            <p>Sahil Khatri - Senior Flutter Developer</p>
            <div className="flex gap-4">
              <a href={personal.github} target="_blank" rel="noreferrer" className="hover:text-cyan-200">GitHub</a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-200">LinkedIn</a>
              <a href={`mailto:${personal.email}`} className="hover:text-cyan-200">Email</a>
            </div>
          </div>
        </footer>
      </div>
    </SmoothScrollProvider>
  );
};

export default PremiumPortfolio;

import { Suspense, lazy } from 'react'
import { motion as MotionTag, useScroll, useSpring } from 'framer-motion'
import {
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationArrow,
} from 'react-icons/fa'
import SplashScreen from './components/SplashScreen'
import CustomCursor from './components/CustomCursor'
import Profile3DOrb from './components/Profile3DOrb'

const ThreeBackground = lazy(() => import('./components/ThreeBackground'))

const projects = [
  {
    title: 'Smart Travel Destination Recommender',
    description:
      'AI-based recommendation system using machine learning and Streamlit to personalize travel destination discovery.',
    live: 'https://smarttravelapp-vbo9celucn3cg66podkwdn.streamlit.app/',
    github: 'https://github.com/gunjan881',
  },
  {
    title: 'Amazon Web Automation Testing',
    description:
      'Automation testing suite for core Amazon workflows with reusable Selenium scripts and robust regression checks.',
    live: 'https://github.com/gunjan881',
    github: 'https://github.com/gunjan881',
  },
  {
    title: 'Calories Burnt Prediction System',
    description:
      'Machine learning model for predicting calories burnt using user activity features and analytical data pipelines.',
    live: 'https://github.com/gunjan881',
    github: 'https://github.com/gunjan881',
  },
  {
    title: 'Charity Donation Management System',
    description:
      'End-to-end platform to streamline donation tracking, allocation transparency, and donor communication workflows.',
    live: 'https://github.com/gunjan881',
    github: 'https://github.com/gunjan881',
  },
]

const skills = {
  Languages: ['Python', 'Java', 'SQL', 'JavaScript'],
  Tools: ['Selenium WebDriver', 'Jupyter', 'VS Code', 'SQL Server'],
}

const skillBars = [
  { label: 'Python & Automation', level: 92 },
  { label: 'Machine Learning', level: 86 },
  { label: 'Selenium Testing', level: 90 },
  { label: 'Problem Solving', level: 88 },
]

const backgroundParticles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  delay: `${(i % 6) * 0.6}s`,
  duration: `${6 + (i % 8)}s`,
}))

function App() {
  return (
    <SplashScreen>
      <CustomCursor />
      <div className="fixed inset-0 -z-20 bg-[radial-gradient(circle_at_top,#5B2C6F_0%,#09060f_45%,#030206_100%)]" />
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {backgroundParticles.map((particle) => (
          <span
            key={particle.id}
            className="light-streak"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <ScrollProgress />

      <main className="text-white">
        <HeroSection />

        <Section id="about" title="About Me">
          <div className="grid gap-8 md:grid-cols-2">
            <GlassCard>
              <p className="leading-relaxed text-white/85">
                MCA (AI & ML) student and software engineer focused on building
                intelligent products with dependable quality engineering.
              </p>
              <p className="mt-4 leading-relaxed text-white/75">
                Skilled in Python, Selenium, Machine Learning, and automation
                testing with a strong passion for solving real-world problems
                through practical innovation.
              </p>
            </GlassCard>
            <GlassCard>
              <h3 className="mb-5 text-xl font-semibold text-[#F5B7B1]">
                Core Strengths
              </h3>
              <div className="space-y-4">
                {skillBars.map((skill) => (
                  <div key={skill.label}>
                    <div className="mb-1 flex justify-between text-sm text-white/80">
                      <span>{skill.label}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <MotionTag.div
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#7D3C98] to-[#F5B7B1]"
                        style={{ width: 0 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </Section>

        <Section id="skills" title="Skills & Tools">
          <div className="grid gap-6 md:grid-cols-2">
            {Object.entries(skills).map(([group, list]) => (
              <GlassCard key={group}>
                <h3 className="mb-4 text-xl font-semibold text-[#BB8FCE]">
                  {group}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {list.map((item) => (
                    <MotionTag.div
                      key={item}
                      whileHover={{ y: -4, rotateX: 6, rotateY: -4 }}
                      className="rounded-xl border border-white/15 bg-black/25 p-3 text-sm text-white/85 shadow-[0_0_15px_rgba(187,143,206,0.25)]"
                    >
                      {item}
                    </MotionTag.div>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Featured Projects">
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <TiltCard key={project.title} delay={index * 0.08}>
                <h3 className="text-xl font-semibold text-[#F5B7B1]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    className="cta-secondary magnetic"
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                  </a>
                  <a
                    className="cta-secondary magnetic"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </TiltCard>
            ))}
          </div>
        </Section>

        <Section id="achievements" title="Achievement Spotlight">
          <GlassCard className="border-[#F5B7B1]/40 shadow-[0_0_25px_rgba(245,183,177,0.28)]">
            <p className="text-sm uppercase tracking-[0.2em] text-[#F5B7B1]">
              Patent Published
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-white">
              Physiotherapy Web Application
            </h3>
            <p className="mt-4 max-w-3xl leading-relaxed text-white/80">
              A patented web-based system that provides guided physiotherapy
              exercises, tracks recovery progress, and improves digital
              healthcare accessibility for broader communities.
            </p>
          </GlassCard>
        </Section>

        <Section id="contact" title="Contact">
          <GlassCard>
            <div className="grid gap-4 md:grid-cols-3">
              <a
                href="mailto:gunjanmalhotra881@gmail.com"
                className="contact-link magnetic"
              >
                <FaEnvelope /> gunjanmalhotra881@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/gunjanmalhotra1/"
                target="_blank"
                rel="noreferrer"
                className="contact-link magnetic"
              >
                <FaLinkedin /> LinkedIn
              </a>
              <a
                href="https://github.com/gunjan881"
                target="_blank"
                rel="noreferrer"
                className="contact-link magnetic"
              >
                <FaGithub /> GitHub
              </a>
            </div>
          </GlassCard>
        </Section>
      </main>

      <footer className="mx-auto mt-20 flex w-[92%] max-w-6xl items-center justify-between border-t border-white/15 py-8 text-sm text-white/70">
        <p>© 2026 Gunjan Malhotra</p>
        <div className="flex items-center gap-4 text-lg">
          <a href="https://github.com/gunjan881" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/gunjanmalhotra1/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>
          <a href="mailto:gunjanmalhotra881@gmail.com">
            <FaEnvelope />
          </a>
        </div>
      </footer>
    </SplashScreen>
  )
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="hero-shell relative flex min-h-screen w-full snap-start flex-col justify-center overflow-hidden py-20"
    >
      <div className="hero-3d-bg" aria-hidden="true">
        <span className="hero-shadow-cloud" />
        <span className="hero-grid" />
        <span className="hero-orb hero-orb-one" />
        <span className="hero-orb hero-orb-two" />
        <span className="hero-orb hero-orb-three" />
        <span className="hero-ring hero-ring-one" />
        <span className="hero-ring hero-ring-two" />
        <span className="hero-ring hero-ring-three" />
        <span className="hero-line hero-line-one" />
        <span className="hero-line hero-line-two" />
        <span className="hero-line hero-line-three" />
      </div>
      <div className="hero-inner relative z-10 mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <MotionTag.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.1 }}
          className="mb-4 text-sm uppercase tracking-[0.22em] text-[#BB8FCE]"
        >
          Software Engineer | AI/ML | QA Automation
        </MotionTag.p>

        <div className="grid items-center gap-10 md:grid-cols-[1.35fr_0.85fr]">
          <div className="relative">
            <div className="hero-side-object" aria-hidden="true">
              <span className="hero-side-core" />
              <span className="hero-side-ring hero-side-ring-one" />
              <span className="hero-side-ring hero-side-ring-two" />
              <span className="hero-side-spark hero-side-spark-one" />
              <span className="hero-side-spark hero-side-spark-two" />
            </div>
            <MotionTag.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.2, duration: 0.7 }}
              className="text-4xl font-bold leading-tight sm:text-6xl"
            >
              Gunjan Malhotra
            </MotionTag.h1>
            <MotionTag.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.35, duration: 0.75 }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80"
            >
              Building intelligent systems & ensuring quality through automation.
            </MotionTag.p>
            <MotionTag.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.5, duration: 0.8 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a href="#projects" className="cta-primary magnetic">
                <FaLocationArrow /> View Projects
              </a>
              <a
                href="https://drive.google.com/file/d/1OmouFlfSjrWlRQ0BQFBdb8051k7IPwFp/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className="cta-secondary magnetic"
              >
                <FaDownload /> Download Resume
              </a>
              <a href="#contact" className="cta-secondary magnetic">
                <FaEnvelope /> Contact Me
              </a>
            </MotionTag.div>
          </div>

          <MotionTag.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3.3, duration: 0.9 }}
            className="relative mx-auto h-80 w-80"
          >
            <div className="profile-3d-layer absolute inset-0">
              <Profile3DOrb />
            </div>
            <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,#BB8FCE70,transparent_70%)] blur-2xl" />
            <div className="profile-ring absolute inset-[12%] rounded-full border border-[#F5B7B1]/45" />
            <div className="profile-ring-delayed absolute inset-[4%] rounded-full border border-[#BB8FCE]/35" />
            <img
              src="/gunjan-photo.png"
              alt="Gunjan Malhotra profile"
              className="profile-photo absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#BB8FCE] object-cover object-top shadow-[0_0_35px_rgba(187,143,206,0.7)]"
            />
          </MotionTag.div>
        </div>
      </div>
    </section>
  )
}

function Section({ id, title, children }) {
  return (
    <MotionTag.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className="section-shell relative mx-auto mb-16 w-[92%] max-w-6xl snap-start overflow-hidden rounded-[2rem] px-6 py-10 md:px-8"
    >
      <div className="section-3d-bg" aria-hidden="true">
        <span className="section-orb section-orb-left" />
        <span className="section-orb section-orb-right" />
        <span className="section-grid-glow" />
        <span className="section-ring section-ring-one" />
        <span className="section-ring section-ring-two" />
      </div>
      <h2 className="mb-8 text-3xl font-semibold text-white md:text-4xl">{title}</h2>
      <div className="relative z-10">{children}</div>
    </MotionTag.section>
  )
}

function GlassCard({ children, className = '' }) {
  return (
    <div
      className={`glass-card rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  )
}

function TiltCard({ children, delay = 0 }) {
  return (
    <MotionTag.article
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay }}
      onMouseMove={(event) => {
        const { currentTarget, clientX, clientY } = event
        const rect = currentTarget.getBoundingClientRect()
        const x = (clientX - rect.left) / rect.width - 0.5
        const y = (clientY - rect.top) / rect.height - 0.5
        currentTarget.style.transform = `perspective(800px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg) translateY(-6px)`
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform =
          'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)'
      }}
      className="glass-card rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl transition-transform duration-200"
    >
      {children}
    </MotionTag.article>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
    mass: 0.2,
  })

  return (
    <MotionTag.div
      className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-gradient-to-r from-[#5B2C6F] via-[#BB8FCE] to-[#F5B7B1]"
      style={{ scaleX }}
    />
  )
}

export default App

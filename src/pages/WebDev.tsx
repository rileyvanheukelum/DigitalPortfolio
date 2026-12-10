import { useState } from 'react'

type Project = {
  id: string
  name: string
  category: string
  status: string
  summary: string
  technologies: string[]
  engineeringFocus: string
  challenge: string
  github?: string
  demo?: string

  // Optional project screenshot
  screenshot?: {
    src: string
    alt: string
    caption?: string
  }
}

const projectPathImage = (filename: string) =>
  `${import.meta.env.BASE_URL}media/images/${encodeURIComponent(filename)}`

const projects: Project[] = [
  {
    id: '01',
    name: 'SIDA Website',
    category: 'FULL-STACK WEB PLATFORM',
    status: 'IN DEVELOPMENT',
    summary:
      'A website for the Student Independent Designers and Artists club at Houghton University, connecting clients and campus departments with student creatives for commission opportunities.',
    technologies: ['React', 'Vite','NestJS', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    engineeringFocus:
      'A separated frontend, backend API, and database layers with structured member and project data, and a commission-request workflow designed for future maintainability.',
    challenge:
      'Building a sustainable system with limited resources that can be handed off to future club leaders without requiring full understanding of every implementation detail.',
    github: 'https://github.com/rileyvanheukelum/SIDA',
    screenshot: {
        src: projectPathImage('SIDA Landing Page.png'),
        alt: 'Screenshot of the Student Independent Designers and Artists website landing page',
    },
  },
  {
    id: '02',
    name: 'SecurePass',
    category: 'FULL-STACK APPLICATION',
    status: 'INTERNSHIP PROJECT',
    summary:
      'A full-stack password manager web app developed from scratch during an internship at Belvista Software. Designed for internal company use, but with a scalable design that can be further developed as a public-facing product in the future.',
    technologies: ['React', 'Vite', 'Node.js', 'Microsoft SQL Server', 'Amazon Cognito', 'Web Crypto API'],
    engineeringFocus:
      'Full-stack application development, secure credential management, database design, and the coordination of frontend and backend functionality.',
    challenge:
      'Architecting a secure system usign AES-256 encryption, hashing, and salting to protect sensitive data while allowing teams of users to share credentials with precise access control and auditability.',
    screenshot: {
      src: projectPathImage('Belvista-Software.png'),
      alt: 'The Belvista Software company logo',
    },
  },
  {
    id: '03',
    name: 'Fundamental Computer Skills Tutor',
    category: 'EDUCATIONAL WEB APPLICATION',
    status: 'SENIOR CAPSTONE',
    summary:
      'A team-built learning application that teaches fundamental computer skills through interactive lessons in a simulated Windows 11 desktop environment.',
    technologies: ['React', 'Vite', 'Node.js', 'Express.js', 'Oracle Autonomous Database', 'Oracle Storage Bucket', 'Google Gemini API'],
    engineeringFocus:
      'Building interactive browser-based experiences that simulate desktop computer workflows and support guided learning.',
    challenge:
      'Focused particularly on the database design and implementation, designing the UI layout and graphics, and implementing a decentralized event-bus notification system and lesson runner logic for tracking user actions in the interactive desktop environment.',
    github: 'https://github.com/rileyvanheukelum/FundamentalComputerSkills',
    screenshot: {
        src: projectPathImage('FCST Screenshot.jpg'),
        alt: 'Screenshot of the Fundamental Computer Skills Tutor website',
    },
  },
  {
    id: '04',
    name: 'Web VR Path Prediction Research',
    category: 'WEB VR / RESEARCH',
    status: 'RESEARCH PROJECT',
    summary:
      'A browser-based VR experience developed with the A-Frame WebXR framework to collect research data for point-of-interest-aware path-prediction machine learning models. Intended for potential use in VR redirected walking controllers.',
    technologies: ['A-Frame', 'Render.com', 'Supabase', 'Meta Quest 3 HMD'],
    engineeringFocus:
      'Creating a 3D navigatable browser-based virtual environment for research data collection, with interactions and navigation relevant to the study.',
    challenge:
      'Designing a simple, rapidly deployable VR experience to collect goal-directed walking data for research purposes, while ensuring the experience is comfortable and accessible for participants with varying levels of VR experience.',
    github: 'https://github.com/rileyvanheukelum/POIPathPrediction',
    screenshot: {
        src: projectPathImage('VR App Screenshot.png'),
        alt: 'Screenshot of the web VR path prediction website',
    },
  },
  {
    id: '05',
    name: 'Personal Portfolio',
    category: 'RESPONSIVE WEB DESIGN',
    status: 'LIVE PROJECT',
    summary:
      'A custom portfolio that combines software development, interface design, graphic design, and motion design in a cassette-futurist visual system.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Formspree'],
    engineeringFocus:
      'Reusable components, responsive layouts, custom SVG assets, client-side routing, and deployment through GitHub Pages.',
    challenge:
      'Translating highly specific visual designs into a responsive interface without sacrificing usability, loading performance, or maintainability.',
    github: 'https://github.com/rileyvanheukelum/DigitalPortfolio',
    demo: 'https://www.rileyvanheukelum.com',
    screenshot: {
        src: projectPathImage('Portfolio Screenshot.png'),
        alt: 'Screenshot of the Digital Portfolio website',
    },
  },
]

function WebDev() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null)

  return (
    <main className="min-w-0 bg-[#dedcc4] px-4 py-8 text-[#302b27] sm:px-6 sm:py-12 lg:px-10">
      <div className="mx-auto w-full max-w-7xl">
        {/* Page heading */}
        <header className="mb-8 border-b-2 border-[#5c534b] pb-6 sm:mb-10">
          <p className="mb-2 font-mono text-xs tracking-[0.2em] text-[#756a5d] sm:text-sm">
            SYSTEM DIRECTORY / 03
          </p>

          <h1 className="font-paroxysm text-4xl leading-none tracking-tight sm:text-5xl lg:text-7xl">
            WEB DEVELOPMENT
          </h1>

          <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <p className="max-w-2xl text-sm leading-7 sm:text-base">
              A collection of applications, interactive systems, and web
              experiences exploring the intersection of software engineering
              and interface design.
            </p>

            <a
              href="https://github.com/rileyvanheukelum"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                w-fit
                shrink-0
                items-center
                gap-3
                border-2
                border-[#302b27]
                bg-[#dad5bf]
                px-4 py-3
                font-mono
                text-xs
                font-bold
                tracking-wide
                text-[#dedcc4]
                transition-colors
                hover:bg-[#e3dfca]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#302b27]
              "
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.13c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08v3.12c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>

              VIEW GITHUB PROFILE ↗
            </a>
{/* 
            <p className="shrink-0 font-mono text-xs leading-5 text-[#756a5d]">
              PROJECTS: {String(projects.length).padStart(2, '0')}
              <br />
              FOCUS: ENGINEERING + DESIGN
            </p> */}
          </div>
        </header>

        {/* Project directory */}
        <section
          aria-label="Web development projects"
          className="
            grid
            grid-cols-1
            items-start
            gap-5
            lg:grid-cols-2
            lg:gap-7
          "
        >
          {projects.map((project) => {
            const isExpanded = expandedProject === project.id

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="
                  flex
                  min-w-0
                  md:min-h-[750px]
                  min-h-[400px]
                  flex-col
                  self-start
                  overflow-hidden
                  border
                  border-[#8c8174]
                  bg-[#f0edda]
                  shadow-[4px_4px_0_#b7b19a]
                "
              >
                {/* Card header */}
                <div className="flex items-start justify-between gap-3 border-b border-[#b7b19a] bg-[#302b27] p-4 text-[#dedcc4] sm:p-5">
                  <div className="min-w-0">
                    <p className="mb-2 font-mono text-[10px] tracking-[0.16em] text-[#c0b69f] sm:text-xs">
                      PROJECT_{project.id}
                    </p>

                    <h2 className="font-paroxysm text-xl leading-tight sm:text-2xl">
                      {project.name}
                    </h2>
                  </div>

                  <span className="shrink-0 border border-[#8c8174] px-2 py-1 font-mono text-[9px] leading-4 text-[#dedcc4] sm:text-[10px]">
                    {project.id}
                  </span>
                </div>

                {/* Optional project screenshot */}
                {project.screenshot && (
                  <figure className="aspect-19/9 w-full shrink-0 overflow-hidden border-b border-[#b7b19a] bg-[#302b27]">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View the ${project.name} GitHub repository`}
                        className="block h-full w-full focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#dedcc4]"
                      >
                        <img
                          src={project.screenshot.src}
                          alt={project.screenshot.alt}
                          loading="lazy"
                          decoding="async"
                          className="block h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                        />
                      </a>
                    ) : (
                      <img
                        src={project.screenshot.src}
                        alt={project.screenshot.alt}
                        loading="lazy"
                        decoding="async"
                        className="block h-full w-full object-cover object-top"
                      />
                    )}

                    {project.screenshot.caption && (
                      <figcaption className="border-t border-[#d1cbb5] bg-[#e3dfca] px-4 py-2 font-mono text-[10px] leading-5 text-[#756a5d] sm:px-5">
                        {project.screenshot.caption}
                      </figcaption>
                    )}
                  </figure>
                )}

                {/* Project status and links */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#b7b19a] bg-[#e3dfca] px-4 py-3 sm:px-5">
                  {/* Status */}
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="text-xs font-bold tracking-wide text-[#302b27]">
                      {project.status}
                    </span>
                  </div>

                  {/* Project links */}
                  {(project.github || project.demo) && (
                    <div className="flex flex-wrap gap-2 bg-[#e3dfca]">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            inline-flex items-center gap-2
                            border-2 border-[#302b27]
                            bg-[#dad5bf]
                            px-3 py-2
                            font-mono text-[10px] font-bold
                            tracking-wide text-[#dedcc4]
                            transition-colors
                            hover:bg-[#e3dfca]
                            focus-visible:outline-2
                            focus-visible:outline-offset-2
                            focus-visible:outline-[#302b27]
                          "
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-4 w-4"
                            aria-hidden="true"
                          >
                            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.13c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08v3.12c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                          </svg>
                          VIEW REPOSITORY ↗
                        </a>
                      )}

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            inline-flex items-center gap-2
                            border-2 border-[#302b27]
                            bg-[#dad5bf]
                            px-3 py-2
                            font-mono text-[10px] font-bold
                            tracking-wide text-[#dedcc4]
                            transition-colors
                            hover:bg-[#e3dfca]
                            focus-visible:outline-2
                            focus-visible:outline-offset-2
                            focus-visible:outline-[#302b27]
                          "
                        >
                          LIVE SITE ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-col space-y-5 p-4 sm:p-5">
                  <div>
                    <p className="mb-2 font-mono text-[10px] tracking-[0.12em] text-[#756a5d]">
                      {project.category}
                    </p>

                    <p className="text-sm leading-6 sm:text-base sm:leading-7">
                      {project.summary}
                    </p>
                  </div>

                  {/* Technology stack */}
                  <div>
                    <p className="mb-2 font-mono text-[10px] tracking-[0.12em] text-[#756a5d]">
                      TECHNOLOGY STACK
                    </p>

                    {project.technologies.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="border border-[#a69b83] bg-[#e3dfca] px-2 py-1 font-mono text-[10px] sm:text-xs"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs italic text-[#756a5d]">
                        Stack details to be added.
                      </p>
                    )}
                  </div>

                  {/* Expandable technical case study */}
                  <div className="mt-auto border-t border-[#d1cbb5] pt-4">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedProject(isExpanded ? null : project.id)
                      }
                      className="flex w-full items-center justify-between gap-3 text-left font-mono text-xs font-bold tracking-wide hover:text-[#756a5d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#302b27]"
                    >
                      <span>
                        {isExpanded
                          ? 'CLOSE TECHNICAL NOTES'
                          : 'VIEW TECHNICAL NOTES'}
                      </span>
                      <span aria-hidden="true">
                        {isExpanded ? '−' : '+'}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="mt-4 space-y-4">
                        <div>
                          <h3 className="mb-1 font-mono text-[10px] font-bold tracking-wide">
                            ENGINEERING
                          </h3>
                          <p className="text-sm leading-6 text-[#51483f]">
                            {project.engineeringFocus}
                          </p>
                        </div>

                        <div>
                          <h3 className="mb-1 font-mono text-[10px] font-bold tracking-wide">
                            CHALLENGE
                          </h3>
                          <p className="text-sm leading-6 text-[#51483f]">
                            {project.challenge}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </section>

        {/* Closing note */}
        <footer className="mt-10 border-t-2 border-[#5c534b] pt-5 sm:mt-14">
          <p className="font-mono text-[10px] tracking-[0.15em] text-[#756a5d]">
            END OF DIRECTORY // MORE PROJECTS TO COME
          </p>
        </footer>
      </div>
    </main>
  )
}

export default WebDev

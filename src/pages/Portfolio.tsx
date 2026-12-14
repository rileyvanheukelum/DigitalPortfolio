import { useState } from 'react'
import ProjectLightbox from '../components/ui/ProjectLightbox'
import PortfolioCRT from '../components/ui/PortfolioCRT'
import type { ProcessPageContent } from '../components/ui/ProjectProcessPage'

const projectPathFullVideo = (filename: string) =>
  `${import.meta.env.BASE_URL}media/videos/full/${encodeURIComponent(filename)}`
const projectPathPreviewVideo = (filename: string) =>
  `${import.meta.env.BASE_URL}media/videos/preview/${encodeURIComponent(filename)}`
const projectPathImage = (filename: string) =>
  `${import.meta.env.BASE_URL}media/images/${encodeURIComponent(filename)}`

type ProjectMedia = {
  media: string
  type: 'image' | 'video'
  alt: string
  thumbnail?: string
  preview?: string
}

type Project = {
  title: string
  description: string
  media: string
  preview?: string
  type: 'image' | 'video'
  alt: string
  thumbnail?: string
  blurBackground?: boolean
  additionalMedia?: ProjectMedia[]
  processPage?: ProcessPageContent
}

const motionProjects: Project[] = [
  {
    title: 'Pinesbarrow Stopmotion Countdown',
    description: 'A countdown animation that focused on leveraging scanned graphics, textures, and effects to create a stop-motion aesthetic. Accepted into the Houghton University 36th Annual Juried Student Exhibition.',
    media: projectPathFullVideo('Pinesbarrow Countdown_Full.mp4'),
    preview: projectPathPreviewVideo('Pinesbarrow Countdown_Preview.mp4'),
    type: 'video',
    alt: 'Pinesbarrow Stopmotion Countdown',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Pinesbarrow Countdown.jpg`,

    processPage: {
      leadImage: `${import.meta.env.BASE_URL}media/thumbnails/Pinesbarrow Countdown.jpg`,
      leadImageAlt: 'Pinesbarrow Stopmotion Countdown final project',

      section1: {
        heading: 'Initial Concept & Direction',
        text: 'The primary focus of this project was learning to mimic a stop-motion aesthetic using scanned graphics, textures, and effects. The goal was to create a countdown animation that felt like it was made with physical materials and traditional stop-motion techniques. To add to this effect, I decided to hand-draw my graphics in ink pen and then scan them in digitally.',
        image: projectPathImage('Pinesbarrow Sketches.png'),
        imageAlt: 'Ink pen sketches that were scanned in for the animation graphics.',
      },

      section2: {
        heading: 'Creative Decisions & Development',
        text: 'To create the countdown numbers, I wanted to composite various scraps of newspaper clippings and posters to help sell the stop motion aesthetic while keeping them distinct and legible on the backgorund graphics. I wasn\'t finding many newspaper and poster resources online that I was happy with so I decided to create my own using Affinity Photo. This offered me a chance to emphasize the underlying narrative that the animation was portraying by hiding subtle clues in the newspaper clippings and missing persons posters. ',
        image: projectPathImage('Pinesbarrow Posters.png'),
        imageAlt: 'Some of the posters and news clippings that were developed to build the countdown numbers',
      },

      wrapUp: 'Overall I was very happy with the final visual direction that I was able to achieve with this project, creating a layered and detailed world that emphasized the stop-motion aesthetic I was aiming for, and the final animation was accepted into the Houghton University 36th Annual Juried Student Exhibition.',

      finalImages: [
        {
          src: projectPathImage('Pinesbarrow Countdown End.jpg'),
          alt: 'A still from the end of the countdown animation',
        },
      ],
    },
  },
  {
    title: 'Bloodbarrow Trailer',
    description: 'A mock trailer for a hypothetical horror show titled Bloodbarrow inspired by experimental analog horror projects and seeking to mimic CRT-TV and VHS style distortions and texture.',
    media: projectPathFullVideo('Bloodbarrow Trailer_Full.mp4'),
    preview: projectPathPreviewVideo('Bloodbarrow Trailer_Preview.mp4'),
    type: 'video',
    alt: 'Bloodbarrow Trailer',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Bloodbarrow Trailer.jpg`,

    processPage: {
      leadImage: `${import.meta.env.BASE_URL}media/thumbnails/Bloodbarrow Trailer.jpg`,
      leadImageAlt: 'Bloodbarrow Trailer final project',

      section1: {
        heading: 'Initial Concept & Direction',
        text: 'The goal of this project was to brainstorm a concept for a hypothetical show and create a short trailer for it. Inspired by horror/mystery shows like The Outsider and True Detective, as well as exerimental analog horror projects, I envisioned a psychological horror show exploring the mysterious events of the small isolated town of Pinesbarrow (A town I first introduced in my Pinesbarrow Countdown animation). I started by creating a moodboard to establish the visual identity of the trailer, with high contrast black on red and CRT-TV and VHS style distortions. ',
        image: projectPathImage('BloodBarrow_MoodBoard.jpg'),
        imageAlt: 'Initial moodboard used for establishing the visual direction of the project',
      },

      section2: {
        heading: 'Creative Decisions & Development',
        text: 'During the development of the animation, I wanted to bring in my video elements and graphics with ink-like transitions to emphasize the ominous tone of the trailer. To achieve this effect, I used a combination of video footage of ink spills, track mattes, and effects to bring graphics in and out smoothly while keeping enough detail to be visually understandable.',
        image: projectPathImage('Bloodbarrow Trailer Ink.jpg'),
        imageAlt: 'A still showing the ink transition mid fade from the trailer animation',
      },

      wrapUp: 'I am a huge fan of textured retro-technology aesthetics, and I was very happy with the final visual direction I was able to achieve with this project exploring VHS and CRT-TV style distortions to sell the ominous tone of the trailer and show.',

      finalImages: [
        {
          src: projectPathImage('Bloodbarrow Trailer Devil.jpg'),
          alt: 'A still from the completed trailer animation showing a devil character',
        },
      ],
    },
  },
  {
    title: 'NES Controller Advertisement',
    description: 'A short 3D animated advertisement for an NES controller making use of LCD screen texture and glitch effects.',
    media: projectPathFullVideo('NES Controller Advertisement_Full.mp4'),
    preview: projectPathPreviewVideo('NES Controller Advertisement_Preview.mp4'),
    type: 'video',
    alt: 'NES Controller Advertisement',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/NES Controller Advertisement.jpg`,
    blurBackground: true,
  },
  {
    title: 'Ainulindale',
    description: 'A brief animated recounting of the creation of the world from J.R.R. Tolkien\'s The Silmarillion. Winner of the Ben Frank and Jean Moss Award for artistic excellence in the Houghton University 36th Annual Juried Student Exhibition.',
    media: projectPathFullVideo('Ainulindale Explainer Video_Full.mp4'),
    preview: projectPathPreviewVideo('Ainulindale Explainer Video_Preview.mp4'),
    type: 'video',
    alt: 'Ainulindale',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Ainulindale Explainer Video.jpg`,
  },
  {
    title: 'Exposure Triangle Animations',
    description:
      'A title card and two illustrative animations developed for a collaborative video project explaining the exposure triangle in photography. Designed a style guide and created corresponding animations that were edited together with video footage from other team memebers.',
    media: projectPathFullVideo('Exposure Balance_Full.mp4'),
    preview: projectPathPreviewVideo('Exposure Balance_Preview.mp4'),
    type: 'video',
    alt: 'Exposure Balance Explainer',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Exposure Balance.jpg`,
    additionalMedia: [
      {
        media: projectPathFullVideo('Exposure Triangle_Full.mp4'),
        preview: projectPathPreviewVideo('Exposure Triangle_Preview.mp4'),
        type: 'video',
        alt: 'Exposure Triangle Title Card',
        thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Exposure Triangle.jpg`,
      },
      {
        media: projectPathFullVideo('Flipbook_Full.mp4'),
        preview: projectPathPreviewVideo('Flipbook_Preview.mp4'),
        type: 'video',
        alt: 'Bouncing Ball Flipbook',
        thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Flipbook.jpg`,
      }
    ],
  },
  {
    title: 'Windows 95 Styled Animated Joke',
    description: 'An animated question-response joke inspired by retro Windows 95 computer boot up sequences and OS interfaces.',
    media: projectPathFullVideo('Windows95 Joke_Full.mp4'),
    preview: projectPathPreviewVideo('Windows95 Joke_Preview.mp4'),
    type: 'video',
    alt: 'Windows 95 Styled Animated Joke',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Windows95 Joke.jpg`,
    blurBackground: true,
  },
  // {
  //   title: 'Camera Setup Title Card',
  //   description: 'An introductory title card created for a video project focused on explaining how to set up a Sony A660 camera for video shooting. This graphic was designed with an alpha chaNnel to transition between video footage.',
  //   media: projectPathFullVideo('Camera Explainer Transition_Full.mp4'),
  //   preview: projectPathPreviewVideo('Camera Explainer Transition_Preview.mp4'),
  //   type: 'video',
  //   alt: 'Camera Setup Title Card',
  //   thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Camera Explainer Transition.jpg`,
  // },
  {
    title: 'Luthen\'s Monologue',
    description: 'A kinetic typography project set to a portion of Luthen\'s monologue from season 1, episode 10 of Andor focused on creating interesting motion with primarily typographic elements.',
    media: projectPathFullVideo('Kinetic Typography_Full.mp4'),
    preview: projectPathPreviewVideo('Kinetic Typography_Preview.mp4'),
    type: 'video',
    alt: 'Luthen\'s Monologue',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Kinetic Typography.jpg`,
  },
  // {
  //   title: 'Lower Thirds Dragon',
  //   description: 'A vector based lower thirds animation featuring basic character rigging and animation to creating a dragon and fantasy aesthetic.',
  //   media: projectPathFullVideo('Lower Thirds_Full.mp4'),
  //   preview: projectPathPreviewVideo('Lower Thirds_Preview.mp4'),
  //   type: 'video',
  //   alt: 'Lower Thirds Dragon',
  //   thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Lower Thirds.jpg`,
  // }
]

const designProjects: Project[] = [
  {
    title: 'Paranoia',
    description: 'A digital illustration exploring the feeling of paranoia. Created in Photoshop by compositing several photographic and illustrative elements and layering adjustment and texture layers to create a surreal, uneasy aesthetic.',
    media: projectPathImage('Paranoia.jpg'),
    type: 'image',
    alt: 'Paranoia',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Paranoia.jpg`,
  },
  {
    title: 'Astral Journeys',
    description:
      'A set of three images depicting traditional forms of a travel (trains, boats, and cars) trasposed impossiblely into an outer-space environment. These images were composited in Photoshop using primarily self photographed elements',
    media: projectPathImage('Quantum Engine.jpg'),
    type: 'image',
    alt: 'A train traveling out of a wormhole in space',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Quantum Engine.jpg`,
    additionalMedia: [
      {
        media: projectPathImage('Cosmic Harbor.jpg'),
        type: 'image',
        alt: 'A boat flying away from a cosmic harbor in space',
        thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Cosmic Harbor.jpg`,
      },
      {
        media: projectPathImage('Astral Roadway.jpg'),
        type: 'image',
        alt: 'An impossibly long space road bridging the gap between two planets',
        thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Astral Roadway.jpg`,
      },
    ],
  },
  {
    title: 'Ray-Ban Meta Glasses Advertisement',
    description: 'A fake advertisement for Meta-Ray Ban AI glasses, critiquing the threat to privacy that they represent. This project was creating in Photoshop in collaboration with James Adenuga.',
    media: projectPathImage('MetaRayban.jpg'),
    type: 'image',
    alt: 'Ray-Ban Meta Glasses Advertisement',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/MetaRayban.jpg`,
  },
  {
    title: 'The Aperture',
    description: 'A digital illustration of a shattered night sky and an exaggerated aurora borealis. Composited in Photoshop using self photographed and sourced elements and layered adjustment layers to create an abstract, dream-like setting.',
    media: projectPathImage('The Aperture.jpg'),
    type: 'image',
    alt: 'The Aperture',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/The Aperture.jpg`,
  },
  {
    title: 'Stained Glass Warlock',
    description: 'A geometric stained glass style illustration of a warlock character designed using Adobe Photoshop.',
    media: projectPathImage('Stained Glass Warlock.jpg'),
    type: 'image',
    alt: 'Stained Glass Warlock',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Stained Glass Warlock.jpg`,
  },
  {
    title: 'Polaroid Illustration',
    description: 'A vector based illustration of a polaroid camera designed using Adobe Illustrator.',
    media: projectPathImage('Polaroid Illustration.png'),
    type: 'image',
    alt: 'Polaroid Illustration',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Polaroid Illustration.png`,
  },
  // {
  //   title: 'AEE Warning Posters',
  //   description:
  //     'A set of three analog horror inspired warning posters featuring an NES controller, a kitchen pan, and an office desk. Each poster combines 3D models styled with toon shaders and 2D graphic elements to create a cohesive visual series.',
  //   media: projectPathImage('AAE Warning 1.jpg'),
  //   type: 'image',
  //   alt: 'AEE Warning Poster 1 featuring an NES controller',
  //   thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/AAE Warning 1.jpg`,
  //   additionalMedia: [
  //     {
  //       media: projectPathImage('AAE Warning 2.jpg'),
  //       type: 'image',
  //       alt: 'AEE Warning Poster 2 featuring a kitchen pan',
  //     },
  //     {
  //       media: projectPathImage('AAE Warning 3.jpg'),
  //       type: 'image',
  //       alt: 'AEE Warning Poster 3 featuring an office desk',
  //     },
  //   ],
  // }
]

const sketchbookProjects: Project[] = [
    {
    title: 'Portraits',
    description: 'A collection of graphite portrait sketchs. Sketched from reference to practice shading, 3D form, and human facial anatomy.',
    media: projectPathImage('Woman Portrait.jpeg'),
    type: 'image',
    alt: 'Portrait of a woman',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Woman Portrait.jpeg`,
    blurBackground: true,
    additionalMedia: [
      {
        media: projectPathImage('Man Portrait.jpeg'),
        type: 'image',
        alt: 'Portrait of a man',
        thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Man Portrait.jpeg`,
      },
      {
        media: projectPathImage('The Grabber.jpeg'),
        type: 'image',
        alt: 'Ethan Hawke as The Grabber',
        thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/The Grabber.jpeg`,
      },
      {
        media: projectPathImage('Oppenheimer.jpeg'),
        type: 'image',
        alt: 'Cillian Murphy as J. Robert Oppenheimer',
        thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Oppenheimer.jpeg`,
      },
      {
        media: projectPathImage('Fisherman.jpeg'),
        type: 'image',
        alt: 'An elderly fisherman',
        thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Fisherman.jpeg`,
      },
      {
        media: projectPathImage('Chef Slowik.jpeg'),
        type: 'image',
        alt: 'Ralph Fiennes as Chef Julian Slowik',
        thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Chef Slowik.jpeg`,
      },
    ],
  },
    {
    title: 'Figure Poses',
    description: 'Graphite figure pose sketches. Sketched from reference to practice shading, cloth deformation, and human posing and anatomy.',
    media: projectPathImage('Cemetery Statue.jpeg'),
    type: 'image',
    alt: 'Cemetery Statue Sketch',
    thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Cemetery Statue.jpeg`,
    additionalMedia: [
      {
        media: projectPathImage('Woman in Dress.jpeg'),
        type: 'image',
        alt: 'Woman in a dress',
        thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Woman in Dress.jpeg`,
      },
      {
        media: projectPathImage('Man in Suit.jpeg'),
        type: 'image',
        alt: 'Man in a suit and fedora',
        thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Man in Suit.jpeg`,
      },
      {
        media: projectPathImage('Pinstripe Suit.jpeg'),
        type: 'image',
        alt: 'Man in a pinstripe suit',
        thumbnail: `${import.meta.env.BASE_URL}media/thumbnails/Pinstripe Suit.jpeg`,
      },
    ],
  },
]

const allProjects = [
  ...motionProjects,
  ...designProjects,
  ...sketchbookProjects,
]

// Prevent the same media from being requested multiple times.
const preloadedMedia = new Set<string>()

// Keep video elements alive while their metadata loads.
const videoPreloaders: HTMLVideoElement[] = []

export function preloadPortfolioMedia() {
  allProjects.forEach((project) => {
    // Preload project thumbnails.
    if (project.thumbnail && !preloadedMedia.has(project.thumbnail)) {
      preloadedMedia.add(project.thumbnail)

      const image = new Image()
      image.src = project.thumbnail
    }

    // Preload full-resolution images for image projects.
    if (project.type === 'image') {
      const images = [
        project.media,
        ...(project.additionalMedia?.map((item) => item.media) ?? []),
      ]

      images.forEach((src) => {
        if (!preloadedMedia.has(src)) {
          preloadedMedia.add(src)

          const image = new Image()
          image.src = src
        }
      })
    }

    // Load video metadata without intentionally downloading
    // the entire video file.
    if (project.type === 'video' && project.preview) {
      if (!preloadedMedia.has(project.preview)) {
        preloadedMedia.add(project.preview)

        const video = document.createElement('video')
        video.preload = 'metadata'
        video.src = project.preview
        video.load()

        videoPreloaders.push(video)
      }
    }
  })
}

function ProjectSection({
  id,
  title,
  projects,
  onOpen,
}: {
  id: string
  title: string
  projects: Project[]
  onOpen: (project: Project) => void
}) {
  return (
    <section id={id} className="mb-10">
      <div className="mb-8 flex items-center gap-4">
        <div className="h-px flex-1 bg-[#777064]" />

        <h2 className="font-paroxysm text-[18px] tracking-[0.1em] text-[#332d27]">
          {title}
        </h2>

        <div className="h-px flex-1 bg-[#777064]" />
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <PortfolioCRT
            key={project.title}
            {...project}
            onOpen={() => onOpen(project)}
          />
        ))}
      </div>
    </section>
  )
}

function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#dad5bf]">
      <div className="mx-auto w-full max-w-[1800px] px-0 pt-8 md:px-10 lg:px-16">
        <div className="min-w-0 px-6 py-0 sm:px-10 lg:px-14">

          {/* System Directory header */}
          <header className="mb-10 border-b-2 border-[#5c534b] pb-6 sm:mb-12 text-[#302b27]">
            <p className="mb-2 font-mono text-xs tracking-[0.2em] text-[#756a5d] sm:text-sm">
              SYSTEM DIRECTORY / 02
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
              <h1 className="font-paroxysm text-4xl leading-none tracking-tight sm:text-5xl lg:text-7xl">
                CREATIVE WORK
              </h1>

              <p className="font-mono text-xs leading-5 text-[#756a5d]">
                PROJECTS: {String(allProjects.length).padStart(2, '0')}
                <br />
                CATEGORIES: 03
              </p>
            </div>
          </header>

          
          {/* Category index */}
          <nav
            aria-label="Gallery category directory"
            className="mb-12"
          >

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <a
                href="#motion"
                className="
                  group flex min-w-0 items-center justify-between gap-3
                  border border-[#8c8174] bg-[#e3dfca]
                  px-3 py-3 font-mono text-xs
                  transition-colors
                  hover:bg-[#f0edda] hover:text-[#dad5bf]
                  focus-visible:outline-2 focus-visible:outline-offset-2
                  focus-visible:outline-[#302b27]
                "
              >
                <span className="min-w-0">
                  <span className="mb-1 block text-[12px] text-[#756a5d] group-hover:text-[#c0b69f]">
                    DIRECTORY / 01
                  </span>
                  <span className="font-rounded-bold text-[14px]">MOTION GRAPHICS</span>
                </span>
                <span aria-hidden="true">↘</span>
              </a>

              <a
                href="#design"
                className="
                  group flex min-w-0 items-center justify-between gap-3
                  border border-[#8c8174] bg-[#e3dfca]
                  px-3 py-3 font-mono text-xs
                  transition-colors
                  hover:bg-[#f0edda] hover:text-[#dad5bf]
                  focus-visible:outline-2 focus-visible:outline-offset-2
                  focus-visible:outline-[#302b27]
                "
              >
                <span className="min-w-0">
                  <span className="mb-1 block text-[12px] text-[#756a5d] group-hover:text-[#c0b69f]">
                    DIRECTORY / 02
                  </span>
                  <span className="font-rounded-bold text-[14px]">DESIGN</span>
                </span>
                <span aria-hidden="true">↘</span>
              </a>

              <a
                href="#sketchbook"
                className="
                  group flex min-w-0 items-center justify-between gap-3
                  border border-[#8c8174] bg-[#e3dfca]
                  px-3 py-3 font-mono text-xs
                  transition-colors
                  hover:bg-[#f0edda] hover:text-[#dad5bf]
                  focus-visible:outline-2 focus-visible:outline-offset-2
                  focus-visible:outline-[#302b27]
                "
              >
                <span className="min-w-0">
                  <span className="mb-1 block text-[12px] text-[#756a5d] group-hover:text-[#c0b69f]">
                    DIRECTORY / 03
                  </span>
                  <span className="font-rounded-bold text-[14px]">SKETCHBOOK</span>
                </span>
                <span aria-hidden="true">↘</span>
              </a>
            </div>
          </nav>

          {/* Project sections continue here */}
          <ProjectSection
            id="motion"
            title="MOTION GRAPHICS"
            projects={motionProjects}
            onOpen={setSelectedProject}
          />

          <ProjectSection
            id="design"
            title="DESIGN"
            projects={designProjects}
            onOpen={setSelectedProject}
          />

          <ProjectSection
            id="sketchbook"
            title="SKETCHBOOK"
            projects={sketchbookProjects}
            onOpen={setSelectedProject}
          />

          {/* Closing note */}
          <footer className="mt-10 border-t-2 border-[#5c534b] pt-5 sm:mt-14">
            <p className="font-mono text-[10px] tracking-[0.15em] text-[#756a5d] mb-10">
              END OF DIRECTORY // MORE PROJECTS TO COME
            </p>
          </footer>

        </div>
      </div>

      {selectedProject && (
        <ProjectLightbox
          project={selectedProject}
          projects={allProjects}
          onClose={() => setSelectedProject(null)}
          onNavigate={setSelectedProject}
        />
      )}
    </main>
  )
}

export default Portfolio
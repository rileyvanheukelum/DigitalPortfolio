import { useEffect, useState } from 'react'
import ProjectProcessPage from './ProjectProcessPage'
import type { ProcessPageContent } from './ProjectProcessPage'

type ProjectMedia = {
  media: string
  type: 'image' | 'video'
  alt: string
  thumbnail?: string
}

interface Project {
  title: string
  description: string
  media: string
  type: 'image' | 'video'
  alt: string
  thumbnail?: string
  additionalMedia?: ProjectMedia[]
  processPage?: ProcessPageContent
}

interface ProjectLightboxProps {
  project: Project
  projects: Project[]
  onClose: () => void
  onNavigate: (project: Project) => void
}

function ProjectLightbox({
  project,
  projects,
  onClose,
  onNavigate,
}: ProjectLightboxProps) {
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0)
  const [showProcessPage, setShowProcessPage] = useState(false)

  // Keep the primary media first in the collection.
  const mediaItems: ProjectMedia[] = [
    {
      media: project.media,
      type: project.type,
      alt: project.alt,
      thumbnail: project.thumbnail,
    },
    ...(project.additionalMedia ?? []),
  ]

  const currentMedia = mediaItems[currentMediaIndex]

  const currentIndex = projects.findIndex(
    (item) => item.title === project.title
  )

  const previousProject =
    projects[(currentIndex - 1 + projects.length) % projects.length]

  const nextProject =
    projects[(currentIndex + 1) % projects.length]

  // Reset the lightbox whenever another project is opened.
  useEffect(() => {
    setCurrentMediaIndex(0)
    setShowProcessPage(false)
  }, [project.title])

  const handlePrevious = () => {
    onNavigate(previousProject)
  }

  const handleNext = () => {
    onNavigate(nextProject)
  }

  const handlePreviousMedia = () => {
    setCurrentMediaIndex(
      (index) => (index - 1 + mediaItems.length) % mediaItems.length
    )
  }

  const handleNextMedia = () => {
    setCurrentMediaIndex(
      (index) => (index + 1) % mediaItems.length
    )
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        onNavigate(previousProject)
      }

      if (event.key === 'ArrowRight') {
        onNavigate(nextProject)
      }

      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [previousProject, nextProject, onNavigate, onClose])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#171512]/90 p-4 sm:p-6"
      onClick={onClose}
    >
      {/* Previous project */}
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          handlePrevious()
        }}
        className="absolute left-2 top-1/2 z-[110] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#dad5bf] bg-[#302b27] text-[#dad5bf] transition-transform hover:scale-105 sm:left-6 sm:h-12 sm:w-12"
        aria-label={`Previous project: ${previousProject.title}`}
      >
        <svg
          className="h-5 w-5 sm:h-6 sm:w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Project content */}
      <div
        className="
          project-scrollbar flex max-h-[90dvh] w-full max-w-[1000px]
          flex-col items-center overflow-y-auto overscroll-contain
          px-5 py-8 sm:px-8 sm:py-10
        "
        onClick={(event) => event.stopPropagation()}
      >
        {showProcessPage && project.processPage ? (
          <>
            {/* Return to project */}
            <div className="mb-6 flex w-full flex justify-between">
              <button
                type="button"
                onClick={() => setShowProcessPage(false)}
                className="
                  border border-[#8c8174] bg-[#302b27]
                  px-4 py-2 font-mono text-[10px]
                  tracking-[0.15em] text-[#dedcc4]
                  transition-colors hover:bg-[#51483f]
                "
              >
                ← BACK TO PROJECT
              </button>

              {/* Close button */}
              <button
                type="button"
                onClick={onClose}
                className="
                  justify-self-end flex h-8 w-8
                  items-center justify-center
                  rounded-full border border-[#dedcc4]
                  bg-[#302b27] font-rounded text-sm
                  text-[#dedcc4] transition-transform
                  hover:scale-105
                "
                aria-label="Close expanded project"
              >
                ×
              </button>
            </div>

            {/* Process page */}
            <ProjectProcessPage
              title={project.title}
              processPage={project.processPage}
            />
          </>
        ) : (
          <>
            {/* Project header */}
            <div className="flex w-full flex-col gap-3 pb-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-3 sm:pb-6">

              {/* Mobile top row: Counter and close button */}
              <div className="flex w-full items-center justify-between sm:contents">

                {/* Project counter */}
                <p className="whitespace-nowrap font-rounded text-[10px] text-[#8c8174] sm:justify-self-start sm:text-xs">
                  PROJECT {currentIndex + 1} / {projects.length}
                </p>

                {/* Close button */}
                <button
                  type="button"
                  onClick={onClose}
                  className="
                    flex h-8 w-8 shrink-0 items-center justify-center
                    rounded-full border border-[#dedcc4]
                    bg-[#302b27] font-rounded text-sm
                    text-[#dedcc4] transition-transform
                    hover:scale-105 sm:justify-self-end
                  "
                  aria-label="Close expanded project"
                >
                  ×
                </button>

              </div>

              {/* Project title */}
              <h2 className="w-full text-center font-rounded text-base font-bold text-[#dedcc4] sm:col-start-2 sm:row-start-1 sm:w-auto sm:max-w-[600px] sm:text-xl">
                {project.title}
              </h2>

            </div>

            {/* Main project media */}
            <div className="flex w-full items-center justify-center">
              {currentMedia.type === 'image' ? (
                <img
                  key={currentMedia.media}
                  src={currentMedia.media}
                  alt={currentMedia.alt}
                  className={`max-w-full object-contain ${
                    mediaItems.length > 1
                      ? 'max-h-[45vh] sm:max-h-[55vh]'
                      : 'max-h-[55vh] sm:max-h-[65vh]'
                  }`}
                />
              ) : (
                <video
                  key={currentMedia.media}
                  src={currentMedia.media}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className={`max-w-full ${
                    mediaItems.length > 1
                      ? 'max-h-[42vh] sm:max-h-[48vh]'
                      : 'max-h-[55vh] sm:max-h-[65vh]'
                  }`}
                />
              )}
            </div>

            {/* Media navigation */}
            {mediaItems.length > 1 && (
              <div className="flex w-full max-w-[700px] flex-col items-center gap-3">
                <div
                  className="flex max-w-full flex-wrap justify-center gap-2"
                  aria-label="Choose project image"
                >
                  <button
                    type="button"
                    onClick={handlePreviousMedia}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8c8174] bg-[#302b27] text-lg text-[#dad5bf] transition-colors hover:bg-[#51483f]"
                    aria-label="Previous image in project"
                  >
                    ←
                  </button>

                  {mediaItems.map((item, index) => (
                    <button
                      key={item.media}
                      type="button"
                      onClick={() => setCurrentMediaIndex(index)}
                      aria-label={`View image ${index + 1}: ${item.alt}`}
                      aria-pressed={currentMediaIndex === index}
                      className={`h-12 w-12 overflow-hidden border-2 transition-opacity sm:h-20 sm:w-20 ${
                        currentMediaIndex === index
                          ? 'border-[#dedcc4] opacity-100'
                          : 'border-[#756a5d] opacity-60 hover:opacity-100'
                      }`}
                    >
                      {item.type === 'image' ? (
                        <img
                          src={item.thumbnail ?? item.media}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center bg-[#302b27] font-mono text-xs text-[#dedcc4]">
                          VIDEO
                        </span>
                      )}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={handleNextMedia}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8c8174] bg-[#302b27] text-lg text-[#dedcc4] transition-colors hover:bg-[#51483f]"
                    aria-label="Next image in project"
                  >
                    →
                  </button>
                </div>
              </div>
            )}

            {/* Project description */}
            <p className="w-full max-w-[850px] text-center font-rounded text-sm leading-6 text-[#bdb5a3] sm:text-base py-6">
              {project.description}
            </p>

            {/* Process page link */}
            {project.processPage && (
              <button
                type="button"
                onClick={() => {
                  setShowProcessPage(true)
                  setCurrentMediaIndex(0)
                }}
                className="
                  border border-[#dedcc4]
                  bg-[#302b27] px-5 py-3
                  font-mono text-xs tracking-[0.15em]
                  text-[#dad5bf]
                  transition-colors hover:bg-[#51483f]
                "
              >
                VIEW PROJECT PROCESS →
              </button>
            )}
          </>
        )}
      </div>

      {/* Next project */}
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          handleNext()
        }}
        className="absolute right-2 top-1/2 z-[110] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#dad5bf] bg-[#302b27] text-[#dad5bf] transition-transform hover:scale-105 sm:right-6 sm:h-12 sm:w-12"
        aria-label={`Next project: ${nextProject.title}`}
      >
        <svg
          className="h-5 w-5 sm:h-6 sm:w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  )
}

export default ProjectLightbox
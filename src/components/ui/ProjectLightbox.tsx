import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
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
  const [showProcessPage, setShowProcessPage] = useState(false)
  const [playingMediaIndex, setPlayingMediaIndex] = useState<number | null>(null)
  const [zoomedImage, setZoomedImage] = useState<number | null>(null)
  const [imagePosition, setImagePosition] = useState({ x: 50, y: 50 })
  const mediaGalleryRef = useRef<HTMLDivElement>(null)
  const [navigationDirection, setNavigationDirection] = useState<'previous' | 'next'>('next')

  // Toggle zoom on an image, using the click position as the zoom origin.
  const toggleImageZoom = (
    index: number,
    event: MouseEvent<HTMLImageElement>
  ) => {
    if (zoomedImage === index) {
      setZoomedImage(null)
      setImagePosition({ x: 50, y: 50 })
      return
    }

    const bounds = event.currentTarget.parentElement?.getBoundingClientRect()
      ?? event.currentTarget.getBoundingClientRect()

    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100

    setImagePosition({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    })

    setZoomedImage(index)
  }

  // Pan the zoomed image as the pointer moves.
  const panImage = (
    index: number,
    event: MouseEvent<HTMLDivElement>
  ) => {
    if (zoomedImage !== index) return

    const bounds = event.currentTarget.getBoundingClientRect()

    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100

    setImagePosition({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    })
  }

  // Prevent background page scrolling while the lightbox is open.
  useEffect(() => {
    const originalOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [])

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

  const currentIndex = projects.findIndex(
    (item) => item.title === project.title
  )

  const previousProject =
    projects[(currentIndex - 1 + projects.length) % projects.length]

  const nextProject =
    projects[(currentIndex + 1) % projects.length]

  // Reset the lightbox whenever another project is opened.
  useEffect(() => {
    setShowProcessPage(false)
    setPlayingMediaIndex(null)
    setZoomedImage(null)
    setImagePosition({ x: 50, y: 50 })
  }, [project.title])

  // Position the media gallery according to the project navigation direction.
  useEffect(() => {
    const gallery = mediaGalleryRef.current

    if (!gallery) return

    gallery.scrollTo({
      left: navigationDirection === 'previous'
        ? gallery.scrollWidth - gallery.clientWidth
        : 0,
      behavior: 'instant',
    })
  }, [project.title, navigationDirection])

  const handlePrevious = useCallback(() => {
    setNavigationDirection('previous')
    onNavigate(previousProject)
  }, [onNavigate, previousProject])

  const handleNext = useCallback(() => {
    setNavigationDirection('next')
    onNavigate(nextProject)
  }, [onNavigate, nextProject])

  // Keyboard navigation between media items and projects.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      // Ignore keyboard navigation while viewing the process page.
      if (showProcessPage) return

      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
        return
      }

      // Don't intercept arrow keys when interacting with form controls.
      const target = event.target as HTMLElement

      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return
      }

      const direction = event.key === 'ArrowRight' ? 1 : -1
      const gallery = mediaGalleryRef.current

      if (gallery) {
        const maxScroll = gallery.scrollWidth - gallery.clientWidth
        const currentScroll = gallery.scrollLeft
        const tolerance = 2

        const canScrollLeft = currentScroll > tolerance
        const canScrollRight = currentScroll < maxScroll - tolerance

        // Scroll within the gallery when another media item is available.
        if (
          (direction === -1 && canScrollLeft) ||
          (direction === 1 && canScrollRight)
        ) {
          event.preventDefault()

          const firstMediaItem = gallery.firstElementChild as HTMLElement | null
          const scrollAmount = firstMediaItem
            ? firstMediaItem.offsetWidth + 20
            : gallery.clientWidth / 2

          gallery.scrollBy({
            left: direction * scrollAmount,
            behavior: 'smooth',
          })

          return
        }
      }

      // At the beginning or end of the gallery, navigate between projects.
      event.preventDefault()

      if (direction === -1) {
        handlePrevious()
      } else {
        handleNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [
    showProcessPage,
    onClose,
    handlePrevious,
    handleNext,
  ])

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
            <div className="mb-6 flex w-full items-center justify-between">
              <button
                type="button"
                onClick={() => setShowProcessPage(false)}
                className="
                  border border-[#8c8174] bg-[#302b27]
                  px-4 py-2 font-mono text-[10px]
                  tracking-[0.15em] text-[#dad5bf]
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
                  flex h-8 w-8 items-center justify-center
                  rounded-full border border-[#dad5bf]
                  bg-[#302b27] font-rounded-bold text-sm
                  text-[#dad5bf] transition-transform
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
                <p className="whitespace-nowrap font-rounded-bold text-[10px] text-[#8c8174] sm:col-start-1 sm:row-start-1 sm:justify-self-start sm:text-xs">
                  PROJECT {currentIndex + 1} / {projects.length}
                </p>

                {/* Close button */}
                <button
                  type="button"
                  onClick={onClose}
                  className="
                    flex h-8 w-8 shrink-0 items-center justify-center
                    rounded-full border border-[#dad5bf]
                    bg-[#302b27] font-rounded-bold text-sm
                    text-[#dad5bf] transition-transform
                    hover:scale-105 sm:col-start-3 sm:row-start-1 sm:justify-self-end
                  "
                  aria-label="Close expanded project"
                >
                  ×
                </button>
              </div>

              {/* Project title */}
              <h2 className="w-full text-center font-rounded-bold text-base font-bold text-[#dad5bf] sm:col-start-2 sm:row-start-1 sm:w-auto sm:max-w-[600px] sm:text-xl">
                {project.title}
              </h2>
            </div>

            {/* Single media item */}
            {mediaItems.length === 1 && (
              <div className="flex w-full items-center justify-center">
                {mediaItems[0].type === 'image' ? (
                  <div
                    className="
                      relative inline-flex max-h-[65vh] max-w-full
                      overflow-hidden
                    "
                    onMouseMove={(event) => panImage(0, event)}
                  >
                    <img
                      src={mediaItems[0].media}
                      alt={mediaItems[0].alt}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      onClick={(event) => toggleImageZoom(0, event)}
                      className={`
                        max-h-[55vh] max-w-full object-contain
                        transition-transform duration-200
                        sm:max-h-[65vh]
                        ${zoomedImage === 0 ? 'cursor-zoom-out' : 'cursor-zoom-in'}
                      `}
                      style={{
                        transform: `scale(${zoomedImage === 0 ? 2 : 1})`,
                        transformOrigin: `${imagePosition.x}% ${imagePosition.y}%`,
                      }}
                    />
                  </div>
                ) : (
                  <video
                    key={mediaItems[0].media}
                    src={mediaItems[0].media}
                    poster={mediaItems[0].thumbnail}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="max-h-[55vh] max-w-full sm:max-h-[65vh]"
                  />
                )}
              </div>
            )}
            
            {/* Multiple media items: horizontal gallery */}
            {mediaItems.length > 1 && (
              <div className="flex w-full flex-col items-center gap-3">

                {/* Horizontal scrolling media row */}
                <div
                  ref={mediaGalleryRef}
                  className="
                    project-scrollbar flex w-full max-w-[950px]
                    snap-x snap-mandatory gap-5
                    overflow-x-auto overflow-y-hidden
                    overscroll-x-contain pb-4
                  "
                  aria-label="Project media gallery"
                >
                  {mediaItems.map((item, index) => (
                    <div
                      key={`${item.media}-${index}`}
                      className="
                        flex w-[50%] shrink-0 snap-center
                        flex-col items-center justify-center
                      "
                    >
                      {/* Media display */}
                      <div className="flex w-full items-center justify-center">
                        {item.type === 'image' ? (
                          <div
                            className="
                              relative inline-flex max-h-[60vh] max-w-full
                              overflow-hidden
                            "
                            onMouseMove={(event) => panImage(index, event)}
                          >
                            <img
                              src={item.media}
                              alt={item.alt}
                              loading="lazy"
                              decoding="async"
                              onClick={(event) => toggleImageZoom(index, event)}
                              className={`
                                max-h-[50vh] max-w-full object-contain
                                transition-transform duration-200
                                sm:max-h-[60vh]
                                ${zoomedImage === index ? 'cursor-zoom-out' : 'cursor-zoom-in'}
                              `}
                              style={{
                                transform: `scale(${zoomedImage === index ? 2 : 1})`,
                                transformOrigin: `${imagePosition.x}% ${imagePosition.y}%`,
                              }}
                            />
                          </div>
                        ) : playingMediaIndex === index ? (
                          /* Video player after thumbnail is clicked */
                          <video
                            key={item.media}
                            src={item.media}
                            poster={item.thumbnail}
                            controls
                            autoPlay
                            playsInline
                            preload="metadata"
                            className="
                              max-h-[55vh] max-w-full
                              sm:max-h-[65vh]
                            "
                          />
                        ) : (
                          /* Video thumbnail / play button */
                          <button
                            type="button"
                            onClick={() => setPlayingMediaIndex(index)}
                            className="
                              group relative flex w-full
                              items-center justify-center overflow-hidden
                              border border-[#302b27]
                              transition-colors hover:border-[#dad5bf]
                            "
                            aria-label={`Play video: ${item.alt}`}
                          >
                            {item.thumbnail ? (
                              <img
                                src={item.thumbnail}
                                alt={`Preview: ${item.alt}`}
                                loading="lazy"
                                decoding="async"
                                className="
                                  h-full w-full object-contain
                                  transition-transform duration-300
                                  group-hover:scale-[1.02]
                                "
                              />
                            ) : (
                              <div className="
                                flex h-full w-full flex-col
                                items-center justify-center gap-3
                                bg-[#302b27]
                              ">
                                <span className="font-mono text-sm tracking-[0.2em] text-[#8c8174]">
                                  VIDEO PREVIEW
                                </span>
                                <span className="font-mono text-[10px] tracking-widest text-[#756a5d]">
                                  {item.alt}
                                </span>
                              </div>
                            )}

                            {/* Play button overlay */}
                            <span className="
                              absolute flex h-16 w-16
                              items-center justify-center
                              rounded-full border-2 border-[#dad5bf]
                              bg-[#302b27]/85
                              text-[#dad5bf]
                              shadow-lg
                              transition-all duration-200
                              group-hover:scale-110
                              group-hover:bg-[#51483f]
                            ">
                              <svg
                                className="h-7 w-7"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-hidden="true"
                              >
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </span>
                          </button>
                        )}

                      </div>

                      {/* Media item number */}
                      <p className="
                        mt-3 w-full text-center
                        font-mono text-[12px]
                        tracking-[0.15em] text-[#8c8174]
                      ">
                        MEDIA {String(index + 1).padStart(2, '0')} / {String(mediaItems.length).padStart(2, '0')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Project description */}
            <p className="w-full max-w-[850px] py-6 text-center font-rounded-bold text-sm leading-6 text-[#bdb5a3] sm:text-base">
              {project.description}
            </p>

            {/* Process page link */}
            {project.processPage && (
              <button
                type="button"
                onClick={() => {
                  setPlayingMediaIndex(null)
                  setShowProcessPage(true)
                }}
                className="
                  border border-[#dad5bf]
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
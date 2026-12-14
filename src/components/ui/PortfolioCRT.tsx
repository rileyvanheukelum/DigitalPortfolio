import { useEffect, useRef, useState } from 'react'

import portfolioFrame from '../../assets/Portfolio Frame.svg'
import portfolioFrame2 from '../../assets/Portfolio Frame 2.svg'
import portfolioFrameBack from '../../assets/Portfolio Frame Back.svg'
import portfolioFrameLeftButton from '../../assets/Portfolio Frame Left Button.svg'
import portfolioFrameRightButton from '../../assets/Portfolio Frame Right Button.svg'

interface ProjectMedia {
  media: string
  type: 'image' | 'video'
  alt: string
  thumbnail?: string
  preview?: string
}

interface PortfolioCRTProps {
  title: string
  description: string
  media: string
  preview?: string
  type: 'image' | 'video'
  alt?: string
  thumbnail?: string
  blurBackground?: boolean
  onOpen: () => void
  additionalMedia?: ProjectMedia[]
}

const bootAnimationSrc =
  `${import.meta.env.BASE_URL}media/videos/${encodeURIComponent('CRT Boot Up.mp4')}`

function PortfolioCRT({
  title,
  description,
  media,
  preview,
  type,
  alt = '',
  thumbnail,
  blurBackground = false,
  onOpen,
  additionalMedia = [],
}: PortfolioCRTProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isBooting, setIsBooting] = useState(false)
  const [hasBooted, setHasBooted] = useState(false)
  const [isRevealing, setIsRevealing] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const revealStartedRef = useRef(false)

  const cardRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const backgroundVideoRef = useRef<HTMLVideoElement>(null)
  const bootVideoRef = useRef<HTMLVideoElement>(null)

  // Combine the primary media with any additional media.
  const mediaItems: ProjectMedia[] = [
    {
      media,
      type,
      alt,
      thumbnail,
      preview,
    },
    ...additionalMedia,
  ]

  const hasMultipleMedia = mediaItems.length > 1
  const activeMedia = mediaItems[activeIndex]

  // Trigger the boot animation once when this CRT enters the viewport.
  useEffect(() => {
    const card = cardRef.current

    if (!card || hasBooted) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setHasBooted(true)
      return
    }

    let timeoutId: number | undefined

    const startBoot = () => {
      const delay = Math.random() * 450

      timeoutId = window.setTimeout(() => {
        setIsBooting(true)
      }, delay)
    }

    if (!('IntersectionObserver' in window)) {
      startBoot()
      return () => {
        if (timeoutId !== undefined) window.clearTimeout(timeoutId)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect()
          startBoot()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(card)

    return () => {
      observer.disconnect()
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
    }
  }, [hasBooted])

  // Start playback once the animation overlay has mounted.
  useEffect(() => {
    if (!isBooting) return

    const animation = bootVideoRef.current

    if (!animation) {
      setIsBooting(false)
      setHasBooted(true)
      return
    }

    revealStartedRef.current = false
    setIsRevealing(false)

    animation.currentTime = 0

    void animation.play().catch((error) => {
      console.warn('Could not play CRT boot animation:', error)
      setIsBooting(false)
      setHasBooted(true)
    })

    return () => {
      animation.pause()
    }
  }, [isBooting])

  // Play the currently selected video when hovering over the CRT.
  // This also handles switching between carousel items while hovered.
  useEffect(() => {
    const video = videoRef.current
    const backgroundVideo = backgroundVideoRef.current

    if (isHovered && activeMedia.type === 'video') {
      if (video) {
        video.currentTime = 0

        void video.play().catch((error) => {
          console.error(`Could not play preview for "${title}"`, error)
        })
      }

      if (blurBackground && backgroundVideo) {
        backgroundVideo.currentTime = 0

        void backgroundVideo.play().catch(() => {
          // The foreground preview can still play if this fails.
        })
      }
    }

    return () => {
      video?.pause()
      backgroundVideo?.pause()
    }
  }, [activeIndex, isHovered, activeMedia.type, activeMedia.media, blurBackground, title])

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setIsPlaying(false)

    const video = videoRef.current
    const backgroundVideo = backgroundVideoRef.current

    if (video) {
      video.pause()
      video.currentTime = 0
    }

    if (backgroundVideo) {
      backgroundVideo.pause()
      backgroundVideo.currentTime = 0
    }
  }

  // Move to the previous media item.
  const handlePrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? mediaItems.length - 1 : current - 1
    )
    setIsPlaying(false)
  }

  // Move to the next media item.
  const handleNext = () => {
    setActiveIndex((current) =>
      current === mediaItems.length - 1 ? 0 : current + 1
    )
    setIsPlaying(false)
  }

  const handleBootTimeUpdate = () => {
    const animation = bootVideoRef.current

    if (!animation || revealStartedRef.current) return

    // Start revealing 300ms before the animation's end.
    if (
      Number.isFinite(animation.duration) &&
      animation.duration > 0 &&
      animation.currentTime >= animation.duration - 0.3
    ) {
      revealStartedRef.current = true
      setIsRevealing(true)
    }
  }

  const finishBootAnimation = () => {
    revealStartedRef.current = true
    setIsRevealing(true)
    setIsBooting(false)
    setHasBooted(true)
  }

  return (
    <article
      ref={cardRef}
      className="group w-full min-w-0"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="
          relative block w-full
          aspect-[361.78/328.47]
          [container-type:inline-size]
        "
      >
        {/* Back panel */}
        <img
          src={portfolioFrameBack}
          alt=""
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 z-0
            block h-full w-full select-none
          "
          draggable="false"
        />

        {/* CRT screen opening */}
        <div
          className="absolute z-10 overflow-hidden"
          style={{
            left: '3.5%',
            top: '3.0%',
            width: '93%',
            height: '56.5%',
            scale: '1.04',
          }}
        >
          <div className="relative h-full w-full overflow-hidden bg-[#241b18]">

            {/* Optional blurred background */}
            {hasBooted && !isBooting && blurBackground && (
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-0 z-0
                  overflow-hidden
                "
              >
                {activeMedia.type === 'image' ? (
                  <img
                    src={activeMedia.media}
                    alt=""
                    loading="eager"
                    decoding="async"
                    className="
                      absolute inset-0 h-full w-full
                      scale-100 object-cover object-center
                      blur-md opacity-90
                    "
                  />
                ) : (
                  activeMedia.thumbnail && (
                    <img
                      src={activeMedia.thumbnail}
                      alt=""
                      className="
                        absolute inset-0 h-full w-full
                        object-cover blur-md opacity-90
                      "
                    />
                  )
                )}
              </div>
            )}

            {/* Active image */}
            {activeMedia.type === 'image' ? (
              <img
                key={activeIndex}
                src={activeMedia.thumbnail ?? activeMedia.media}
                alt={activeMedia.alt}
                loading="lazy"
                decoding="async"
                className={`
                  absolute inset-0 z-10
                  block h-full w-full object-contain
                  transition-opacity duration-500
                  ${((!hasBooted || isBooting) && !isRevealing)
                    ? 'opacity-0'
                    : 'opacity-100'}
                `}
              />
            ) : (
              <>
                <div
                  className="
                    absolute inset-0 z-10
                    flex items-center justify-center
                  "
                >
                  <video
                    key={activeIndex}
                    ref={videoRef}
                    src={activeMedia.preview ?? activeMedia.media}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onPlaying={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onError={() => setIsPlaying(false)}
                    className={`
                      block max-h-full max-w-full
                      aspect-auto object-contain
                      transition-opacity duration-500
                      ${hasBooted && (!isBooting || isRevealing)
                        ? 'opacity-100'
                        : 'opacity-0'}
                    `}
                  />
                </div>

                {/* Thumbnail remains visible until the preview plays */}
                {activeMedia.thumbnail && (
                  <img
                    key={`thumbnail-${activeIndex}`}
                    src={activeMedia.thumbnail}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className={`
                      pointer-events-none absolute inset-0 z-20
                      h-full w-full object-contain
                      transition-opacity duration-500
                      ${((!hasBooted || isBooting) && !isRevealing) || isPlaying
                        ? 'opacity-0'
                        : 'opacity-100'}
                    `}
                  />
                )}
              </>
            )}

            {/* Scanlines */}
            {hasBooted && !isBooting && (
              <div
                className="pointer-events-none absolute inset-0 z-30"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(to bottom, transparent 0px, transparent 3px, rgba(255,255,255,0.10) 4px)',
                }}
              />
            )}

            {/* CRT boot-up animation */}
            {isBooting && (
              <video
                ref={bootVideoRef}
                src={bootAnimationSrc}
                muted
                playsInline
                preload="auto"
                onTimeUpdate={handleBootTimeUpdate}
                onEnded={finishBootAnimation}
                onError={finishBootAnimation}
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-0 z-40
                  h-full w-full object-cover
                  mix-blend-screen
                "
              />
            )}
          </div>
        </div>

        {/* Lower panel: project title and description */}
        <div
          className="absolute z-10 flex flex-col overflow-hidden"
          style={{
            left: '10.5%',
            top: '67.5%',
            width: '79%',
            height: '25%',
          }}
        >
          <h3
            className="
              mb-[1.5cqw] shrink-0 truncate
              font-paroxysm
              text-[clamp(8px,3.5cqw,20px)]
              leading-tight tracking-wide
              text-[#dad5bf]
            "
          >
            {title}
          </h3>

          <p
            className="
              min-h-0 overflow-hidden
              font-rounded-bold
              text-[clamp(7px,2.75cqw,15px)]
              leading-[1.2] text-[#dad5bf]
            "
          >
            {description}
          </p>
        </div>

        {/* Clickable monitor surface */}
        <button
          type="button"
          onClick={onOpen}
          className="
            absolute inset-0 z-20
            cursor-zoom-in
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[#302b27]
          "
          aria-label={`View ${title} project`}
        />

        {/* Front frame */}
        <img
          src={hasMultipleMedia ? portfolioFrame2 : portfolioFrame}
          alt=""
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 z-30
            block h-full w-full select-none
          "
          draggable="false"
        />

        {/* Carousel navigation — only displayed for multi-media projects */}
        {hasMultipleMedia && (
          <>
            {/* Previous media */}
            <button
              type="button"
              onClick={handlePrevious}
              aria-label={`Previous media for ${title}`}
              className="
                absolute z-40
                left-[.9%] top-[71.25%]
                w-[6.8%]
                transition-transform duration-150
                hover:scale-105 active:scale-95
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#302b27]
              "
            >
              <img
                src={portfolioFrameLeftButton}
                alt=""
                aria-hidden="true"
                draggable="false"
                className="block h-auto w-full"
              />
            </button>

            {/* Next media */}
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next media for ${title}`}
              className="
                absolute z-40
                right-[.9%] top-[71.25%]
                w-[6.8%]
                transition-transform duration-150
                hover:scale-105 active:scale-95
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#302b27]
              "
            >
              <img
                src={portfolioFrameRightButton}
                alt=""
                aria-hidden="true"
                draggable="false"
                className="block h-auto w-full"
              />
            </button>

            {/* Current media position */}
            <span
              className="
                pointer-events-none absolute z-40
                bottom-[35%] left-1/2 -translate-x-1/2
                font-mono text-[clamp(6px,1.8cqw,10px)]
                tracking-widest text-[#dad5bf]
                drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]
              "
              aria-live="polite"
            >
              {String(activeIndex + 1).padStart(2, '0')}
              {' / '}
              {String(mediaItems.length).padStart(2, '0')}
            </span>
          </>
        )}
      </div>
    </article>
  )
}

export default PortfolioCRT
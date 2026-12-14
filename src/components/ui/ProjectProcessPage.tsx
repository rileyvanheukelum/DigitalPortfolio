import { useState } from 'react'
import type { MouseEvent } from 'react'

export interface ProcessSection {
  heading: string
  text: string
  image?: string
  imageAlt?: string
}

export interface ProcessPageContent {
  leadImage?: string
  leadImageAlt?: string
  section1: ProcessSection
  section2: ProcessSection
  wrapUp: string
  finalImages?: {
    src: string
    alt: string
  }[]
}

interface ProjectProcessPageProps {
  title: string
  processPage: ProcessPageContent
}

function ProcessImage({
  src,
  alt,
  label,
  aspectRatio = 'aspect-[4/3]',
}: {
  src?: string
  alt: string
  label: string
  aspectRatio?: string
}) {
  const [isZoomed, setIsZoomed] = useState(false)
  const [imagePosition, setImagePosition] = useState({ x: 50, y: 50 })

  // Toggle zoom using the click position as the zoom origin.
  const toggleZoom = (event: MouseEvent<HTMLImageElement>) => {
    if (isZoomed) {
      setIsZoomed(false)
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

    setIsZoomed(true)
  }

  // Pan the enlarged image as the pointer moves.
  const panImage = (event: MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return

    const bounds = event.currentTarget.getBoundingClientRect()

    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100

    setImagePosition({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    })
  }

  return (
    <div
      className={`
        relative w-full overflow-hidden
        border border-[#dad5bf] bg-[#302b27]
        ${aspectRatio}
      `}
      onMouseMove={panImage}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onClick={toggleZoom}
          className={`
            absolute inset-0 h-full w-full object-contain
            transition-transform duration-200
            ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}
          `}
          style={{
            transform: `scale(${isZoomed ? 2 : 1})`,
            transformOrigin: `${imagePosition.x}% ${imagePosition.y}%`,
          }}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#dad5bf]">
            IMAGE PLACEHOLDER
          </span>
          <span className="font-rounded-bold text-xs text-[#dad5bf]">
            {label}
          </span>
        </div>
      )}
    </div>
  )
}

function ProcessSectionBlock({
  number,
  section,
}: {
  number: string
  section: ProcessSection
}) {
  return (
    <section className="grid grid-cols-1 items-start gap-6 border-t border-[#dad5bf] py-8 md:grid-cols-[1fr_0.85fr] md:gap-10">
      <div>
        <p className="mb-3 font-mono text-xs tracking-[0.2em] text-[#dad5bf]">
          SECTION / {number}
        </p>

        <h3 className="mb-4 font-paroxysm text-2xl tracking-wide text-[#dad5bf]">
          {section.heading}
        </h3>

        <p className="font-rounded-bold text-sm leading-7 text-[#dad5bf] text-justify">
          {section.text}
        </p>
      </div>

      <ProcessImage
        src={section.image}
        alt={section.imageAlt ?? ''}
        label={`Visual evidence for Section ${number}`}
      />
    </section>
  )
}

function ProjectProcessPage({
  title,
  processPage,
}: ProjectProcessPageProps) {
  return (
    <article className="w-full">
      {/* Page header */}
      <header className="mb-8 border-b-2 border-[#dad5bf] pb-5">
        <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#dad5bf]">
          PROJECT ARCHIVE / CREATIVE PROCESS
        </p>

        <h2 className="font-paroxysm text-3xl leading-tight tracking-wide text-[#dad5bf] sm:text-4xl">
          {title}
        </h2>

        <p className="mt-3 font-mono text-[10px] tracking-widest text-[#dad5bf]">
          PROCESS DOCUMENTATION
        </p>
      </header>

      {/* Lead image */}
      <section className="mb-10">
        <p className="mb-3 font-mono text-xs tracking-[0.2em] text-[#dad5bf]">
          LEAD IMAGE / FINAL PRODUCT
        </p>

        <ProcessImage
          src={processPage.leadImage}
          alt={processPage.leadImageAlt ?? `${title} final product`}
          label="Add a lead image of the final project"
          aspectRatio="aspect-video"
        />
      </section>

      {/* Section 1 */}
      <ProcessSectionBlock
        number="01"
        section={processPage.section1}
      />

      {/* Section 2 */}
      <ProcessSectionBlock
        number="02"
        section={processPage.section2}
      />

      {/* Wrap-up */}
      <section className="border-t border-[#dad5bf] py-8">
        <p className="mb-3 font-mono text-xs tracking-[0.2em] text-[#dad5bf]">
          WRAP-UP / FINAL RESULT
        </p>

        <h3 className="mb-4 font-paroxysm text-2xl tracking-wide text-[#dad5bf]">
          Final Outcome
        </h3>

        <p className="mb-8 font-rounded-bold text-sm leading-7 text-[#dad5bf] text-justify">
          {processPage.wrapUp}
        </p>

        {/* Additional final-product images */}
        {processPage.finalImages && processPage.finalImages.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {processPage.finalImages.map((image, index) => (
              <ProcessImage
                key={`${image.src}-${index}`}
                src={image.src}
                alt={image.alt}
                label="Final project image"
                aspectRatio="aspect-video"
              />
            ))}
          </div>
        ) : (
          <ProcessImage
            alt={`${title} final product`}
            label="Add additional images of the completed project"
            aspectRatio="aspect-video"
          />
        )}
      </section>

      {/* Page footer */}
      <footer className="border-t-2 border-[#dad5bf] pt-4">
        <p className="font-mono text-[10px] tracking-[0.15em] text-[#dad5bf]">
          END OF PROCESS DOCUMENTATION
        </p>
      </footer>
    </article>
  )
}

export default ProjectProcessPage
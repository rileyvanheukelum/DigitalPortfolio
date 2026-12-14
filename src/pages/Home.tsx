import { useEffect, useRef, useState } from 'react'
import DemoReelMonitor from '../components/ui/DemoReelMonitor'

function Home() {
  const [showIntro, setShowIntro] = useState(true)
  const [showLightbox, setShowLightbox] = useState(false)
  const [introLoaded, setIntroLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia('(max-width: 1023px)').matches
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 1023px)')

    const handleChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  const demoReel = isMobile
    ? `${import.meta.env.BASE_URL}media/videos/reel/DemoReel_2026_v2_Low.mp4`
    : `${import.meta.env.BASE_URL}media/videos/reel/DemoReel_2026_v2_Mid.mp4`

  useEffect(() => {
    const video = videoRef.current

    if (!video) return

    video.load()

    video.play().catch(() => {
      // Autoplay may be blocked by the browser.
    })
  }, [demoReel])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIntroLoaded(true)
    }, 100)

    return () => window.clearTimeout(timer)
  }, [])

  const handleScreenClick = () => {
    if (showIntro) {
      setShowIntro(false)
    }

    setShowLightbox(true)
  }

  const handleCloseLightbox = () => {
    setShowLightbox(false)
  }

  return (
    <main className="flex flex-col bg-[#dad5bf]">

      {/* ==========================================================
          DEMO REEL MONITOR

          Desktop uses the landscape frame.
          Tablet/mobile uses the purpose-built portrait frame.

          The video, intro overlay, and playing indicator are shared
          between both layouts.
          ========================================================== */}
      <DemoReelMonitor
        videoRef={videoRef}
        demoReel={demoReel}
        isMobile={isMobile}
        showIntro={showIntro}
        introLoaded={introLoaded}
        onScreenClick={handleScreenClick}
      />

      {/* ============================================================
          DEMO REEL LIGHTBOX
          ============================================================ */}
      {showLightbox && (
        <div
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-[#171512]/95
            p-4
            sm:p-6
          "
          onClick={handleCloseLightbox}
        >
          <div
            className="
              relative
              flex
              max-h-[95vh]
              max-w-[95vw]
              flex-col
              items-center
              justify-center
            "
            onClick={(event) => event.stopPropagation()}
          >
            <video
              src={demoReel}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="
                max-h-[85vh]
                max-w-[92vw]
                object-contain
              "
            />

            {/* Audio credit */}
            <p
              className="
                mt-3
                text-center
                font-mono
                text-[10px]
                tracking-[0.12em]
                text-[#dad5bf]/70
                sm:text-xs
              "
            >
              MUSIC BY KARL CASEY @ WHITE BAT AUDIO
            </p>

            {/* Close button */}
            <button
              type="button"
              onClick={handleCloseLightbox}
              className="
                absolute
                -right-3
                -top-3
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                border
                border-[#dad5bf]
                bg-[#302b27]
                font-rounded-bold
                text-lg
                text-[#dad5bf]
                transition-transform
                hover:scale-105
              "
              aria-label="Close demo reel"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </main>
  )
}

export default Home
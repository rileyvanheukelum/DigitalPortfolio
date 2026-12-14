import { useEffect, useRef, useState } from 'react'
import DemoReelMonitor from '../components/ui/DemoReelMonitor'

function Home() {
  const [showIntro, setShowIntro] = useState(true)
  const [showLightbox, setShowLightbox] = useState(false)
  const [isPlaying] = useState(false)
  const [introLoaded, setIntroLoaded] = useState(false)

  const videoRef = useRef<HTMLVideoElement>(null)

  const demoReel = `${import.meta.env.BASE_URL}media/videos/reel/DemoReel_2026_v1.mp4`

  useEffect(() => {
    const video = videoRef.current

    if (!video) return

    video.play().catch(() => {
      // Autoplay may be blocked by the browser.
      // The user can still start the video by clicking.
    })

    const timer = window.setTimeout(() => {
      setIntroLoaded(true)
    }, 100)

    return () => window.clearTimeout(timer)
  }, [])

  // const handleScreenClick = () => {
  //   if (showIntro) {
  //     setShowIntro(false)
  //     return
  //   }

  //   setShowLightbox(true)
  // }
  const handleScreenClick = () => {
    if (showIntro) {
      setShowIntro(false)
    }

    setShowLightbox(true)
  }

  const handleCloseLightbox = () => {
    setShowLightbox(false)
  }

  useEffect(() => {
    // Avoid aggressive preloading on connections where bandwidth
    // may be limited.
    const connection = (
      navigator as Navigator & {
        connection?: {
          saveData?: boolean
          effectiveType?: string
        }
      }
    ).connection

    if (
      connection?.saveData ||
      connection?.effectiveType === 'slow-2g' ||
      connection?.effectiveType === '2g'
    ) {
      return
    }

    let cancelled = false

    const preload = () => {
      if (cancelled) return

      import('./Portfolio').then(({ preloadPortfolioMedia }) => {
        if (!cancelled) {
          preloadPortfolioMedia()
        }
      })
    }

    // Wait until the browser has some idle time.
    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(preload, {
        timeout: 4000,
      })

      return () => {
        cancelled = true
        window.cancelIdleCallback(idleId)
      }
    }

    const timeoutId = setTimeout(preload, 2000)

    return () => {
      cancelled = true
      clearTimeout(timeoutId)
    }
  }, [])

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
        showIntro={showIntro}
        introLoaded={introLoaded}
        isPlaying={isPlaying}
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
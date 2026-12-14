import footerBanner from '../../assets/Footer Banner.svg'

function Footer() {
  return (
    <footer
      className="
        relative
        w-full
        min-h-[55px]
        overflow-hidden
        bg-[#302b27]

        min-[800px]:aspect-[1920/64]
        min-[800px]:min-h-0
      "
    >
      {/* ============================================================
          ILLUSTRATOR FOOTER BANNER
          ============================================================ */}
      <img
        src={footerBanner}
        alt=""
        aria-hidden="true"
        className="
          absolute
          inset-0
          h-full
          w-full
          select-none
          object-cover
          object-center

          min-[800px]:object-fill
        "
        draggable="false"
      />

      {/* ============================================================
          RESPONSIVE DESIGN CANVAS

          Content scales relative to the width of the footer.
          ============================================================ */}
      <div
        className="
          absolute
          inset-0
          w-full
          container-type:inline-size
        "
      >
        {/* ==========================================================
            COPYRIGHT
            ========================================================== */}
        <p
          className="
            absolute
            left-[8%]
            top-1/2
            z-10
            -translate-y-1/2

            font-rounded-bold
            text-[clamp(9px,2.2cqw,14px)]
            font-bold
            leading-none
            text-[#dad5bf]
            whitespace-nowrap

            min-[450px]:left-[10%]
            min-[450px]:text-[clamp(9px,1.6cqw,14px)]

            min-[800px]:left-[25%]
            min-[800px]:text-[clamp(7px,0.7cqw,14px)]
          "
        >
          © {new Date().getFullYear()} Riley Van Heukelum
        </p>

        {/* ==========================================================
            SOCIAL LINKS
            ========================================================== */}
        <div
          className="
            absolute
            right-[8%]
            top-1/2
            z-10
            flex
            -translate-y-1/2
            items-center
            gap-[clamp(5px,1.5cqw,11px)]

            min-[450px]:right-[10%]
            min-[450px]:gap-[clamp(5px,1cqw,11px)]

            min-[800px]:right-[25%]
            min-[800px]:gap-[clamp(5px,0.55cqw,11px)]
          "
        >
          {/* Email */}
          <a
            href="mailto:riley@rileyvanheukelum.com"
            aria-label="Email Riley Van Heukelum"
            title="Email"
            className="
              flex
              h-[clamp(24px,5.5cqw,35px)]
              w-[clamp(24px,5.5cqw,35px)]
              shrink-0
              items-center
              justify-center
              rounded-[clamp(3px,0.7cqw,5px)]
              border
              border-[#dad5bf]
              bg-[#dad5bf]
              text-[#302b27]
              transition-all
              duration-150
              hover:bg-[#f1efd9]

              min-[450px]:h-[clamp(24px,4cqw,35px)]
              min-[450px]:w-[clamp(24px,4cqw,35px)]

              min-[800px]:h-[clamp(20px,1.8cqw,35px)]
              min-[800px]:w-[clamp(20px,1.8cqw,35px)]
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="
                h-[clamp(12px,2.8cqw,20px)]
                w-[clamp(12px,2.8cqw,20px)]

                min-[450px]:h-[clamp(12px,2cqw,20px)]
                min-[450px]:w-[clamp(12px,2cqw,20px)]

                min-[800px]:h-[clamp(11px,1cqw,20px)]
                min-[800px]:w-[clamp(11px,1cqw,20px)]
              "
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/rileyvanheukelum"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Riley Van Heukelum on LinkedIn"
            title="LinkedIn"
            className="
              flex
              h-[clamp(24px,5.5cqw,35px)]
              w-[clamp(24px,5.5cqw,35px)]
              shrink-0
              items-center
              justify-center
              rounded-[clamp(3px,0.7cqw,5px)]
              border
              border-[#dad5bf]
              bg-[#dad5bf]
              text-[#302b27]
              transition-all
              duration-150
              hover:bg-[#f1efd9]

              min-[450px]:h-[clamp(24px,4cqw,35px)]
              min-[450px]:w-[clamp(24px,4cqw,35px)]

              min-[800px]:h-[clamp(20px,1.8cqw,35px)]
              min-[800px]:w-[clamp(20px,1.8cqw,35px)]
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="
                h-[clamp(12px,2.8cqw,20px)]
                w-[clamp(12px,2.8cqw,20px)]

                min-[450px]:h-[clamp(12px,2cqw,20px)]
                min-[450px]:w-[clamp(12px,2cqw,20px)]

                min-[800px]:h-[clamp(11px,1cqw,20px)]
                min-[800px]:w-[clamp(11px,1cqw,20px)]
              "
              aria-hidden="true"
            >
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.48v6.27ZM5.32 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.54 20.45H7.1V9H3.54v11.45Z" />
            </svg>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/rileyvanheukelum"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Riley Van Heukelum on GitHub"
            title="GitHub"
            className="
              flex
              h-[clamp(24px,5.5cqw,35px)]
              w-[clamp(24px,5.5cqw,35px)]
              shrink-0
              items-center
              justify-center
              rounded-[clamp(3px,0.7cqw,5px)]
              border
              border-[#dad5bf]
              bg-[#dad5bf]
              text-[#302b27]
              transition-all
              duration-150
              hover:bg-[#f1efd9]

              min-[450px]:h-[clamp(24px,4cqw,35px)]
              min-[450px]:w-[clamp(24px,4cqw,35px)]

              min-[800px]:h-[clamp(20px,1.8cqw,35px)]
              min-[800px]:w-[clamp(20px,1.8cqw,35px)]
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="
                h-[clamp(12px,2.8cqw,20px)]
                w-[clamp(12px,2.8cqw,20px)]

                min-[450px]:h-[clamp(12px,2cqw,20px)]
                min-[450px]:w-[clamp(12px,2cqw,20px)]

                min-[800px]:h-[clamp(11px,1cqw,20px)]
                min-[800px]:w-[clamp(11px,1cqw,20px)]
              "
              aria-hidden="true"
            >
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.13c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08v3.12c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
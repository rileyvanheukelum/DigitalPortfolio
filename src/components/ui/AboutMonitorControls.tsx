import {
  MonitorDial,
  MonitorRocker,
} from './MonitorControls'

interface AboutMonitorControlsProps {
  className?: string
}

function AboutMonitorControls({
  className = '',
}: AboutMonitorControlsProps) {
  return (
    <div
      role="group"
      aria-label="Monitor controls"
      className={`
        absolute
        inset-0
        z-30
        pointer-events-none
        ${className}
      `}
    >
      {/* FIVE ROCKER SWITCHES */}
      {[
        '63.5%',
        '67.5%',
        '71.5%',
        '75.5%',
        '79.5%',
      ].map((left, index) => (
        <MonitorRocker
          key={index}
          label={`Monitor rocker switch ${index + 1}`}
          className="
            !absolute
            !top-[91.2%]
            !h-[6.8%]
            !w-[3%]
            pointer-events-auto
          "
          style={{ left }}
        />
      ))}

      {/* LEFT DIAL */}
      <MonitorDial
        label="Left monitor dial"
        className="
          !absolute
          !left-[85.5%]
          !top-[90.5%]
          !w-[6.1%]
          !max-w-none
          pointer-events-auto
        "
      />

      {/* RIGHT DIAL */}
      <MonitorDial
        label="Right monitor dial"
        className="
          !absolute
          !left-[92.8%]
          !top-[90.5%]
          !w-[6.1%]
          !max-w-none
          pointer-events-auto
        "
      />
    </div>
  )
}

export default AboutMonitorControls
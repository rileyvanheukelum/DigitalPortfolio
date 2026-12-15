
import { useRef, useState } from 'react'

import buttonAsset from '../../assets/Button.svg'
import dialTopAsset from '../../assets/Dial Top.svg'
import dialBottomAsset from '../../assets/Dial Bottom.svg'
import horizontalSliderAsset from '../../assets/Horizontal Slider.svg'
import horizontalSliderHeadAsset from '../../assets/Horizontal Slider Head.svg'
import verticalSliderAsset from '../../assets/Vertical Slider.svg'
import verticalSliderHeadAsset from '../../assets/Vertical Slider Head.svg'
import longButtonAsset from '../../assets/Long Enter Button.svg'
import screwAsset from '../../assets/Small Screw.svg'
import rockerOff from '../../assets/Gray Rocker Switch Off.svg'
import rockerOn from '../../assets/Gray Rocker Switch On.svg'


interface ControlProps {
  className?: string
  label: string
}

export function MonitorButton({
  className = '',
  label,
}: ControlProps) {
  const [pressed, setPressed] = useState(false)

  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onBlur={() => setPressed(false)}
      className={`relative block cursor-pointer transition-transform ${
        pressed ? 'translate-y-[2px]' : ''
      } ${className}`}
    >
      <img
        src={buttonAsset}
        alt=""
        draggable={false}
        className="pointer-events-none block h-full w-full select-none"
      />
    </button>
  )
}

export function MonitorLongButton({
  className = '',
  label,
}: ControlProps) {
  const [pressed, setPressed] = useState(false)

  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onBlur={() => setPressed(false)}
      className={`relative block cursor-pointer transition-transform ${
        pressed ? 'translate-y-[2px]' : ''
      } ${className}`}
    >
      <img
        src={longButtonAsset}
        alt=""
        draggable={false}
        className="pointer-events-none block h-full w-full select-none"
      />
    </button>
  )
}

interface MonitorRockerProps {
  label: string
  className?: string
  style?: React.CSSProperties
}

export function MonitorRocker({
  label,
  className = '',
  style,
}: MonitorRockerProps) {
  const [isOn, setIsOn] = useState(false)

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={isOn}
      onClick={() => setIsOn((previous) => !previous)}
      style={style}
      className={`relative block overflow-hidden ${className}`}
    >
      <img
        src={isOn ? rockerOn : rockerOff}
        alt=""
        draggable={false}
        className="block h-full w-full object-contain"
      />
    </button>
  )
}

interface SliderProps extends ControlProps {
  orientation: 'horizontal' | 'vertical'
}

export function MonitorSlider({
  className = '',
  label,
  orientation,
}: SliderProps) {
  const [value, setValue] = useState(50)
  const trackRef = useRef<HTMLDivElement>(null)

  const isHorizontal = orientation === 'horizontal'

  const updateValue = (clientX: number, clientY: number) => {
    const track = trackRef.current

    if (!track) return

    const rect = track.getBoundingClientRect()

    const nextValue = isHorizontal
      ? ((clientX - rect.left) / rect.width) * 100
      : ((rect.bottom - clientY) / rect.height) * 100

    setValue(Math.max(0, Math.min(100, nextValue)))
  }

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    event.preventDefault()

    event.currentTarget.setPointerCapture(event.pointerId)

    updateValue(event.clientX, event.clientY)
  }

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return

    updateValue(event.clientX, event.clientY)
  }

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>
  ) => {
    const increment = isHorizontal
      ? event.key === 'ArrowRight'
      : event.key === 'ArrowUp'

    const decrement = isHorizontal
      ? event.key === 'ArrowLeft'
      : event.key === 'ArrowDown'

    if (increment) {
      event.preventDefault()
      setValue((current) => Math.min(100, current + 5))
    }

    if (decrement) {
      event.preventDefault()
      setValue((current) => Math.max(0, current - 5))
    }

    if (event.key === 'Home') {
      setValue(0)
    }

    if (event.key === 'End') {
      setValue(100)
    }
  }

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onKeyDown={handleKeyDown}
      className={`relative touch-none select-none cursor-pointer ${
        isHorizontal
          ? 'aspect-[251.16/263.53] w-full'
          : 'aspect-[144.68/291.26] h-full'
      } ${className}`}
    >
      {/* Slider track */}
      <img
        src={
          isHorizontal
            ? horizontalSliderAsset
            : verticalSliderAsset
        }
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Moving slider head */}
      <img
        src={
          isHorizontal
            ? horizontalSliderHeadAsset
            : verticalSliderHeadAsset
        }
        alt=""
        draggable={false}
        className="pointer-events-none absolute"
        style={
          isHorizontal
            ? {
                left: `${value}%`,
                top: '40%',
                height: '16%',
                width: 'auto',
                transform: 'translate(-50%, -50%)',
              }
            : {
                left: '20%',
                top: `${100 - value}%`,
                height: 'auto',
                width: '38%',
                transform: 'translate(-50%, -50%)',
              }
        }
      />
    </div>
  )
}

export function MonitorDial({
  className = '',
  label,
}: ControlProps) {
  const [rotation, setRotation] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const dialRef = useRef<HTMLDivElement>(null)
  const lastPointerAngle = useRef(0)

  // Find the pointer's angle relative to the dial's center.
  const getPointerAngle = (clientX: number, clientY: number) => {
    const dial = dialRef.current
    if (!dial) return 0

    const rect = dial.getBoundingClientRect()

    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height * 0.428

    return Math.atan2(
      clientY - centerY,
      clientX - centerX
    ) * (180 / Math.PI)
  }

  const handlePointerDown = (
    event: React.PointerEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)

    lastPointerAngle.current = getPointerAngle(
      event.clientX,
      event.clientY
    )

    setIsDragging(true)
  }

  const handlePointerMove = (
    event: React.PointerEvent<HTMLButtonElement>
  ) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      return
    }

    const currentAngle = getPointerAngle(
      event.clientX,
      event.clientY
    )

    let angleDifference = currentAngle - lastPointerAngle.current

    // Prevent jumps when crossing the -180/180 degree boundary.
    if (angleDifference > 180) angleDifference -= 360
    if (angleDifference < -180) angleDifference += 360

    setRotation((current) => current + angleDifference)

    lastPointerAngle.current = currentAngle
  }

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault()
      setRotation((current) => current + 5)
    }

    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault()
      setRotation((current) => current - 5)
    }
  }

  return (
    <div
      ref={dialRef}
      className={`relative mx-auto aspect-[79.2/92.47] w-full max-w-[70px] sm:max-w-[110px] md:max-w-none ${className}`}
    >
      {/* Stationary dial base */}
      <img
        src={dialBottomAsset}
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none"
      />

      {/* Rotating dial face and pointer */}
      <button
        type="button"
        aria-label={`${label}. Drag to rotate. Use the arrow keys for fine adjustments.`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onLostPointerCapture={handlePointerUp}
        onKeyDown={handleKeyDown}
        className={`absolute z-[1] cursor-grab touch-none border-0 bg-transparent p-0 ${
          isDragging ? 'cursor-grabbing' : ''
        }`}
        style={{
          left: '50%',
          top: '42.8%',
          width: '51%',
          aspectRatio: '44.67 / 58.16',
          transform: `translate(-50%, -61.6%) rotate(${rotation}deg)`,
          transformOrigin: '50% 61.6%',
          transition: isDragging ? 'none' : 'transform 160ms ease-out',
        }}
      >
        <img
          src={dialTopAsset}
          alt=""
          draggable={false}
          className="pointer-events-none block h-full w-full select-none"
        />
      </button>

      {/* Fixed curved highlight and shadow strokes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-[2] rounded-full"
        style={{
          left: '50%',
          top: '42.8%',
          width: '51%',
          aspectRatio: '1',
          transform: 'translate(-50%, -50%)',

          // Create a narrow ring rather than filling the entire circle.
          background: `
            conic-gradient(
              from -90deg,
              #b5b29f -0deg 180deg,
              transparent 90deg 180deg,
              #5c534b 180deg 360deg,
              transparent 270deg 360deg
            )
          `,

          // Cut out the center to leave only the outer stroke.
          mask: `
            radial-gradient(
              farthest-side,
              transparent calc(100% - 3px),
              #000 calc(100% - 1px)
            )
          `,
          WebkitMask: `
            radial-gradient(
              farthest-side,
              transparent calc(100% - 3px),
              #000 calc(100% - 1px)
            )
          `,
        }}
      />
    </div>
  )
}

export function MonitorScrew({
  className = '',
  label,
}: ControlProps) {
  return (
    <img
      src={screwAsset}
      alt={label}
      draggable={false}
      className={`pointer-events-none block h-full w-full select-none ${className}`}
    />
)}
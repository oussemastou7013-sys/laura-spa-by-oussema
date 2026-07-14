export function WaveDivider({
  className,
  flip = false,
  color = 'var(--ivory)',
}: {
  className?: string
  flip?: boolean
  color?: string
}) {
  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-[60px] w-full sm:h-[90px] md:h-[120px]"
        style={{ transform: flip ? 'rotate(180deg)' : undefined }}
      >
        <path
          fill={color}
          d="M0,64L60,58.7C120,53,240,43,360,48C480,53,600,75,720,80C840,85,960,75,1080,64C1200,53,1320,43,1380,37.3L1440,32L1440,120L0,120Z"
        />
      </svg>
    </div>
  )
}

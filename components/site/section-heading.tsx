import { Reveal } from './reveal'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'dark',
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'center' | 'left'
  tone?: 'dark' | 'light'
}) {
  const isCenter = align === 'center'
  const titleColor = tone === 'light' ? 'text-ivory' : 'text-forest'
  const descColor = tone === 'light' ? 'text-ivory/75' : 'text-muted-foreground'

  return (
    <div className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}>
      {eyebrow ? (
        <Reveal>
          <div className={`flex items-center gap-3 ${isCenter ? 'justify-center' : ''}`}>
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs font-medium uppercase tracking-luxe text-gold">
              {eyebrow}
            </span>
            <span className="h-px w-8 bg-gold" />
          </div>
        </Reveal>
      ) : null}
      <Reveal delay={0.1}>
        <h2
          className={`mt-5 font-serif text-4xl font-medium leading-tight text-balance sm:text-5xl md:text-6xl ${titleColor}`}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.2}>
          <p className={`mt-5 text-base leading-relaxed text-pretty sm:text-lg ${descColor}`}>
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}

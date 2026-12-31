import { useRef } from 'react'
import SectionHeading from '../components/common/SectionHeading'
import QualityPillarCard from '../components/cards/QualityPillarCard'
import { qualityPillars } from '../data/qualityPillars'
import { useScrollReveal } from '../hooks/useGSAPAnimations'

export default function Quality() {
  const scope = useRef(null)
  useScrollReveal(scope)
  return (
    <section id="quality-pillars" ref={scope} className="section-y w-full bg-purple-tint" aria-labelledby="quality-title">
      <div className="container-page">
        <SectionHeading
          id="quality-title"
          align="center"
          eyebrow="Structural Framework"
          title="The Six Pillars of Our Quality Approach"
          description="We work with carefully selected international manufacturing partners to source reliable poultry healthcare products."
        />
        <div className="mb-space-xl grid grid-cols-1 gap-space-md sm:gap-space-lg md:grid-cols-2 lg:grid-cols-3">
          {qualityPillars.map((p, i) => (
            <QualityPillarCard key={p.title} index={i} {...p} />
          ))}
        </div>

        <div
          data-reveal
          className="callout-biotech flex flex-col items-center justify-between gap-space-lg rounded-xl p-space-md shadow-xl sm:p-space-lg md:flex-row lg:p-space-xl"
        >
          <div className="max-w-2xl min-w-0">
            <span className="mb-space-xs inline-block rounded-sm border border-border-subtle bg-purple-tint px-3 py-1 text-label-sm uppercase tracking-wider text-purple-violet">
              Global Manufacturing • Local Commitment
            </span>
            <h2 className="mb-space-xs text-headline-md text-purple-plum">World-class Science Tailored for Indian Farm Realities</h2>
            <p className="text-body-md text-text-body">
              We combine international manufacturing expertise with our in-depth understanding of the Indian poultry
              market to bring dependable healthcare solutions to poultry professionals.
            </p>
          </div>
          <div className="min-w-0 shrink-0 text-center md:text-right">
            <p className="mb-space-xs text-label-sm uppercase tracking-widest text-purple-violet">Corporate Standard</p>
            <div className="text-title font-bold text-green-emerald">ZenAvian Healthcare</div>
            <p className="text-body-sm text-text-muted">Quality Products. Trusted Partnerships. Better Poultry Health.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

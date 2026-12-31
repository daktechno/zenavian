export default function QualityPillarCard({ index, title, description }) {
  return (
    <article
      data-reveal
      className="rounded-xl border border-border-subtle bg-white p-space-md shadow-sm transition-all hover:border-purple-violet/40 sm:p-space-lg"
    >
      <div className="mb-space-sm flex size-10 items-center justify-center rounded-lg border border-border-subtle bg-purple-tint text-title font-bold text-purple-plum">
        {String(index + 1).padStart(2, '0')}
      </div>
      <h3 className="mb-space-xs text-headline-sm text-purple-plum">{title}</h3>
      <p className="text-body-md text-text-body">{description}</p>
    </article>
  )
}

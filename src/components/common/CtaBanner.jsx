// import { useRef } from 'react'
// import Button from './Button'
// import { useScrollReveal } from '../../hooks/useGSAPAnimations'

// /** Gradient call-to-action band (from the Home design). */
// export default function CtaBanner({ title, text, actions }) {
//   const scope = useRef(null)
//   useScrollReveal(scope)
//   return (
//     <section ref={scope} className="w-full bg-white pb-12 lg:pb-24" aria-label={title}>
//       <div className="container-page">
//         <div data-reveal className="rounded-2xl bg-gradient-to-r from-plum-dark via-plum-deep to-primary p-space-lg text-white shadow-xl lg:p-space-xl">
//           <div className="flex flex-col items-start justify-between gap-space-lg md:flex-row md:items-center">
//             <div className="min-w-0 max-w-2xl">
//               <h2 className="mb-space-xs text-headline-md text-white">{title}</h2>
//               <p className="text-body-md text-white/85">{text}</p>
//             </div>
//             <div className="flex w-full shrink-0 flex-col gap-space-sm sm:w-auto sm:flex-row">
//               {actions.map(({ label, ...a }) => (
//                 <Button key={label} {...a}>{label}</Button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }




import { useRef } from 'react'
import Button from './Button'
import { useScrollReveal } from '../../hooks/useGSAPAnimations'

/** Call-to-action band */
export default function CtaBanner({ title, text, actions }) {
  const scope = useRef(null)
  useScrollReveal(scope)

  return (
    <section ref={scope} className="w-full bg-white pb-12 lg:pb-24" aria-label={title}>
      <div className="container-page">
        <div
          data-reveal
          className="relative overflow-hidden rounded-2xl border border-purple-glow bg-purple-midnight p-space-lg text-white shadow-2xl lg:p-space-xl"
        >
          {/* Ambient glow & subtle dot texture matching Hero */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-purple-glow)_0%,transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(var(--color-purple-lilac)_1px,transparent_1px)] [background-size:20px_20px]" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-space-lg md:flex-row md:items-center">
            <div className="min-w-0 max-w-2xl">
              <h2 className="mb-space-xs text-headline-md text-white">{title}</h2>
              <p className="text-body-md leading-relaxed text-hero-sub/90">{text}</p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-space-sm sm:w-auto sm:flex-row sm:flex-wrap">
              {actions.map(({ label, variant, ...a }, index) => (
                <Button
                  key={label}
                  {...a}
                  variant={variant || (index === 0 ? 'mint' : 'hero')}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
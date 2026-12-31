import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Download, ArrowRight } from 'lucide-react'
import { navItems, ROUTES } from '../../data/navigation'
import TopContactBar from './TopContactBar'
import MobileNavigation from './MobileNavigation'
import Logo from '../common/Logo'
import Button from '../common/Button'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => setMenuOpen(false), [pathname])
  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    const onResize = () => window.innerWidth >= 1280 && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50 shadow-[0_1px_12px_rgba(14,6,22,0.08)]">
      <TopContactBar />
      <div className="relative border-b border-border-subtle bg-white/95 backdrop-blur-xl">
        <div className="container-page flex h-20 items-center justify-between gap-space-md">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-space-xs xl:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.id}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `inline-flex items-center whitespace-nowrap rounded-lg border px-3 py-1.5 text-label-md transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-violet ${isActive
                    ? 'border-purple-violet/25 bg-purple-tint font-semibold text-purple-violet shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]'
                    : 'border-transparent text-purple-plum hover:-translate-y-px hover:border-border-subtle hover:bg-purple-tint/70 hover:text-purple-violet active:translate-y-0 active:bg-border-subtle/70'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-space-sm">
            <Button
              href={`${ROUTES.products}#catalogue`}
              variant="primary"
              icon={Download}
              iconClassName="text-white"
              className="hidden min-h-11 px-space-md py-2 sm:inline-flex xl:min-h-10"
            >
              Catalogue (PDF)
            </Button>
            <Button
              href={ROUTES.distributor}
              icon={ArrowRight}
              variant="outline"
              iconPosition="right"
              className="hidden min-h-11 px-space-md py-2 sm:inline-flex xl:min-h-10"
            >
              Distributor Enquiry
            </Button>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-border-subtle bg-white text-purple-plum transition-colors hover:bg-purple-tint hover:text-purple-violet active:bg-border-subtle focus-visible:outline-purple-violet xl:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
            </button>
          </div>
        </div>
        <MobileNavigation id="mobile-navigation" open={menuOpen} onNavigate={closeMenu} />
      </div>
    </header>
  )
}



// import { useEffect, useState } from 'react'
// import { NavLink, useLocation } from 'react-router-dom'
// import { Menu, X, Download, ArrowRight } from 'lucide-react'
// import { navItems, ROUTES } from '../../data/navigation'
// import TopContactBar from './TopContactBar'
// import MobileNavigation from './MobileNavigation'
// import Logo from '../common/Logo'
// import Button from '../common/Button'

// export default function Header() {
//   const [menuOpen, setMenuOpen] = useState(false)
//   const [scrolled, setScrolled] = useState(false)
//   const { pathname } = useLocation()
//   const closeMenu = () => setMenuOpen(false)

//   useEffect(() => setMenuOpen(false), [pathname])

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 12)
//     onScroll()
//     window.addEventListener('scroll', onScroll, { passive: true })
//     return () => window.removeEventListener('scroll', onScroll)
//   }, [])

//   useEffect(() => {
//     if (!menuOpen) return undefined
//     const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
//     const onResize = () => window.innerWidth >= 1280 && setMenuOpen(false)
//     document.addEventListener('keydown', onKey)
//     window.addEventListener('resize', onResize)
//     return () => {
//       document.removeEventListener('keydown', onKey)
//       window.removeEventListener('resize', onResize)
//     }
//   }, [menuOpen])

//   return (
//     <header
//       className={`fixed inset-x-0 top-0 z-50 transition-shadow duration-300 ${
//         scrolled
//           ? 'shadow-[0_10px_30px_-10px_rgba(14,6,22,0.18)]'
//           : 'shadow-[0_1px_12px_rgba(14,6,22,0.06)]'
//       }`}
//     >
//       <TopContactBar />
//       <div
//         className={`relative border-b transition-colors duration-300 ${
//           scrolled
//             ? 'border-border-subtle/90 bg-white/95 backdrop-blur-xl'
//             : 'border-border-subtle/70 bg-white/85 backdrop-blur-md'
//         }`}
//       >
//         <div className="container-page flex h-20 items-center justify-between gap-space-md">
//           <div className="shrink-0 transition-transform duration-200 hover:scale-[1.01]">
//             <Logo />
//           </div>

//           <nav
//             aria-label="Primary"
//             className="hidden items-center gap-1 rounded-xl border border-border-subtle/70 bg-alabaster/80 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] xl:flex"
//           >
//             {navItems.map((item) => (
//               <NavLink
//                 key={item.id}
//                 to={item.to}
//                 end={item.end}
//                 className={({ isActive }) =>
//                   `inline-flex items-center whitespace-nowrap rounded-lg px-3.5 py-1.5 text-label-md transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-violet ${
//                     isActive
//                       ? 'bg-white font-semibold text-purple-violet shadow-[0_1px_3px_rgba(45,20,59,0.12),inset_0_0_0_1px_rgba(114,50,153,0.18)]'
//                       : 'text-purple-plum/90 hover:bg-white/75 hover:text-purple-violet active:scale-[0.98]'
//                   }`
//                 }
//               >
//                 {item.label}
//               </NavLink>
//             ))}
//           </nav>

//           <div className="flex shrink-0 items-center gap-space-sm">
//             <Button
//               href={`${ROUTES.products}#catalogue`}
//               variant="primary"
//               icon={Download}
//               iconClassName="text-white transition-transform duration-200 group-hover:translate-y-0.5"
//               className="group hidden min-h-11 px-space-md py-2 shadow-sm transition-all duration-200 hover:-translate-y-px hover:shadow-[0_6px_18px_-6px_var(--color-green-emerald)] sm:inline-flex xl:min-h-10"
//             >
//               Catalogue (PDF)
//             </Button>
//             <Button
//               href={ROUTES.distributor}
//               icon={ArrowRight}
//               variant="outline"
//               iconPosition="right"
//               iconClassName="transition-transform duration-200 group-hover:translate-x-0.5"
//               className="group hidden min-h-11 px-space-md py-2 transition-all duration-200 hover:-translate-y-px sm:inline-flex xl:min-h-10"
//             >
//               Distributor Enquiry
//             </Button>
//             <button
//               type="button"
//               className="inline-flex size-11 items-center justify-center rounded-lg border border-border-subtle bg-white text-purple-plum shadow-sm transition-all duration-200 hover:border-purple-violet/30 hover:bg-purple-tint hover:text-purple-violet active:scale-95 focus-visible:outline-purple-violet xl:hidden"
//               aria-label={menuOpen ? 'Close menu' : 'Open menu'}
//               aria-expanded={menuOpen}
//               aria-controls="mobile-navigation"
//               onClick={() => setMenuOpen((o) => !o)}
//             >
//               {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
//             </button>
//           </div>
//         </div>
//         <MobileNavigation id="mobile-navigation" open={menuOpen} onNavigate={closeMenu} />
//       </div>
//     </header>
//   )
// }
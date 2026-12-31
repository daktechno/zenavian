import { NavLink } from 'react-router-dom'
import { Download, ArrowRight } from 'lucide-react'
import { navItems, ROUTES } from '../../data/navigation'
import Button from '../common/Button'

export default function MobileNavigation({ id, open, onNavigate }) {
  return (
    <div
      id={id}
      hidden={!open}
      className="absolute inset-x-0 top-full max-h-[calc(100dvh-7.25rem)] overflow-y-auto overscroll-contain border-b border-border-subtle bg-white shadow-lg xl:hidden"
    >
      <nav aria-label="Mobile" className="container-page py-space-md">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.to}
                end={item.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex min-h-12 items-center rounded-lg border px-space-md text-title transition-colors focus-visible:outline-purple-violet ${
                    isActive
                      ? 'border-transparent bg-purple-tint font-semibold text-purple-violet'
                      : 'border-transparent text-purple-plum hover:bg-purple-tint hover:text-purple-violet active:bg-border-subtle'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mt-space-md grid gap-space-sm sm:grid-cols-2">
          <Button href={`${ROUTES.products}#catalogue`} variant="primary" icon={Download} onClick={onNavigate} iconClassName="text-white">
            Catalogue (PDF)
          </Button>
          <Button href={ROUTES.distributor} variant="outline" icon={ArrowRight} iconPosition="right" onClick={onNavigate}>
            Distributor Enquiry
          </Button>
        </div>
      </nav>
    </div>
  )
}

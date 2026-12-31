import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { getMetadata } from '../../seo/routeMetadata'

/** Visible breadcrumb trail; mirrors the BreadcrumbList JSON-LD (same source: routeMetadata). */
export default function Breadcrumbs({ path }) {
  const crumbs = getMetadata(path).breadcrumbs || []
  if (!crumbs.length) return null
  const items = [{ name: 'Home', path: '/' }, ...crumbs]
  return (
    <nav aria-label="Breadcrumb" className="border-b border-border-subtle/60 bg-alabaster">
      <ol className="container-page flex flex-wrap items-center gap-x-1 py-2 text-label-sm text-text-muted">
        {items.map((c, i) => {
          const last = i === items.length - 1
          return (
            <li key={c.path} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className="font-semibold text-purple-plum">{c.name}</span>
              ) : (
                <>
                  <Link to={c.path} className="inline-flex min-h-8 items-center transition-colors hover:text-purple-violet active:text-purple-plum hover:underline">
                    {c.name}
                  </Link>
                  <ChevronRight aria-hidden="true" size={14} className="shrink-0 text-muted-gray" />
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

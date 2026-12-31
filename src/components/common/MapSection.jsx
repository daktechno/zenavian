import { useRef, useState } from 'react'
import { MapPin, Navigation, ExternalLink, MapPinned } from 'lucide-react'
import { locations, getDirectionsUrl, getEmbedUrl, getMapsUrl } from '../../data/locations'
import { useScrollReveal } from '../../hooks/useGSAPAnimations'

/**
 * Location map for Hyderabad & Bengaluru. Config-driven (data/locations.js): city-level search only,
 * no invented pins. The Google map loads on request (privacy + performance); directions/open links always work.
 */
export default function MapSection({ headingLevel = 2 }) {
  const scope = useRef(null)
  useScrollReveal(scope)
  const [activeId, setActiveId] = useState(locations[0].id)
  const [loaded, setLoaded] = useState({})
  const active = locations.find((l) => l.id === activeId)
  const H = `h${headingLevel}`

  return (
    <section id="locations" ref={scope} className="section-y w-full bg-white" aria-labelledby="locations-title">
      <div className="container-page">
        <div data-reveal className="mb-space-lg max-w-3xl">
          <div className="mb-space-xs text-label-sm font-semibold uppercase tracking-wider text-purple-violet">Poultry Corridor Hubs</div>
          <H id="locations-title" className="text-headline-lg text-purple-plum">Find Us in Hyderabad &amp; Bengaluru</H>
          <p className="mt-space-sm text-body-lg text-text-body">
            ZenAvian Healthcare serves poultry healthcare enquiries from Hyderabad and Bengaluru. Street addresses will be
            published here once confirmed — until then use the city directions below, or contact us to arrange a visit.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4">
            <div role="tablist" aria-label="Select a location" className="mb-space-md flex gap-space-xs">
              {locations.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  role="tab"
                  id={`tab-${l.id}`}
                  aria-selected={l.id === activeId}
                  aria-controls="map-panel"
                  onClick={() => setActiveId(l.id)}
                  className={`min-h-11 flex-1 rounded-lg border px-space-md text-label-md transition-colors focus-visible:outline-purple-violet ${
                    l.id === activeId
                      ? 'border-purple-violet bg-purple-violet font-semibold text-white'
                      : 'border-border-subtle bg-white text-text-body hover:bg-purple-tint hover:text-purple-violet active:bg-border-subtle'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <div data-reveal className="rounded-lg border border-border-subtle bg-white p-space-md shadow-sm">
              <div className="mb-space-xs flex items-center gap-space-xs text-label-sm font-semibold uppercase tracking-wider text-purple-violet">
                <MapPin aria-hidden="true" size={16} /> {active.role}
              </div>
              <h3 className="text-headline-sm text-purple-plum">{active.city}, {active.region}</h3>
              <p className="mt-1 text-body-sm text-text-muted">{active.description}</p>
              {active.addressLines.length > 0 ? (
                <address className="mt-space-sm text-body-md not-italic text-purple-plum">
                  {active.addressLines.map((a) => <div key={a}>{a}</div>)}
                </address>
              ) : (
                <p className="mt-space-sm text-body-sm text-text-muted">Street address to be confirmed.</p>
              )}
              <div className="mt-space-md flex flex-col gap-space-sm">
                <a href={getDirectionsUrl(active)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <Navigation aria-hidden="true" size={16} className="text-white" />
                  <span>Get Directions to {active.city}</span>
                </a>
                <a href={getMapsUrl(active)} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <ExternalLink aria-hidden="true" size={16} />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          <div id="map-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`} className="min-w-0 lg:col-span-8">
            <div data-reveal className="relative min-h-[320px] overflow-hidden rounded-xl border border-border-subtle bg-alabaster shadow-md sm:min-h-[420px]">
              {loaded[active.id] ? (
                <iframe
                  key={active.id}
                  title={`Map of ${active.city}, ${active.region}, India`}
                  src={getEmbedUrl(active)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 size-full border-0"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-space-sm p-space-md text-center">
                  <MapPinned aria-hidden="true" size={40} className="text-purple-violet" />
                  <p className="text-title font-semibold text-purple-plum">{active.city}, {active.region}, India</p>
                  <p className="max-w-sm text-body-sm text-text-body">
                    The interactive map is provided by Google Maps and loads only when you choose to view it.
                  </p>
                  <button type="button" onClick={() => setLoaded((s) => ({ ...s, [active.id]: true }))} className="btn-tonal">
                    <span>Load Map</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

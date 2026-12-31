import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, MessageCircle, ArrowRight } from 'lucide-react'
import ContactCard from '../components/cards/ContactCard'
import Button from '../components/common/Button'
import DistributorEnquiryForm from '../components/forms/DistributorEnquiryForm'
import { contactInfo } from '../data/contactInfo'
import { locations } from '../data/locations'
import { useScrollReveal } from '../hooks/useGSAPAnimations'
import { WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../utils/constants'

export default function Contact() {
  const scope = useRef(null)
  useScrollReveal(scope)
  const { email, phones, hours, hub } = contactInfo
  return (
    <section id="contact-details" ref={scope} className="section-y w-full bg-white" aria-labelledby="contact-title">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-space-xl lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <h2 id="contact-title" data-reveal className="mb-space-sm text-headline-lg text-purple-plum">Get in Touch</h2>
            <p data-reveal className="mb-space-lg text-body-md leading-relaxed text-text-body">
              Reach out to our scientific advisory desk, institutional sales coordinators, or logistics teams directly.
            </p>
            <div className="space-y-space-md">
              <div data-reveal>
                <ContactCard icon={Mail} label="Official Corporate Email">
                  <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center break-all text-[15px] font-semibold min-[360px]:text-title text-purple-plum transition-colors hover:text-purple-violet active:text-purple-plum">{email}</a>
                </ContactCard>
              </div>
              <div data-reveal>
                <ContactCard icon={Phone} label="Direct Telephone Support">
                  <div className="flex flex-wrap items-center gap-x-space-xs text-title font-semibold text-purple-plum">
                    {phones.map((p, i) => (
                      <span key={p.tel}>
                        <a href={`tel:${p.tel}`} className="inline-flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-purple-violet active:text-purple-plum">{p.display}</a>
                        {i < phones.length - 1 && <span aria-hidden="true"> / </span>}
                      </span>
                    ))}
                  </div>
                  <div className="text-body-sm text-text-muted">{hours}</div>
                </ContactCard>
              </div>
              <div data-reveal>
                <ContactCard icon={MapPin} label={hub.name}>
                  <div className="text-body-md font-semibold text-purple-plum">{locations.map((l) => l.city).join(' & ')}, India</div>
                  <div className="text-body-sm text-text-muted">{hub.note}</div>
                  <Link to="/contact#locations" className="inline-flex min-h-11 items-center gap-1 text-label-md font-semibold text-purple-plum transition-colors hover:text-purple-violet active:text-purple-plum">
                    View map &amp; directions <ArrowRight aria-hidden="true" size={14} />
                  </Link>
                </ContactCard>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div data-reveal className="rounded-2xl border border-border-subtle bg-alabaster p-space-lg shadow-sm">
              <h3 className="mb-space-xs text-headline-sm text-purple-plum">Fastest Way to Reach Us</h3>
              <p className="mb-space-md text-body-md text-text-body">Message our team on WhatsApp for product, veterinary and business queries.</p>
              <Button href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)} icon={MessageCircle} iconClassName="text-white">
                WhatsApp Our Team
              </Button>
            </div>

            <div data-reveal className="mt-space-lg rounded-2xl border border-border-subtle bg-white p-space-md shadow-sm sm:p-space-lg">
              <h3 className="mb-space-xs text-headline-sm text-purple-plum">
                Distributor &amp; Institutional Enquiry Form
              </h3>
              <p className="mb-space-md text-body-sm leading-relaxed text-text-body">
                Share your business details and our team will get in touch about distribution opportunities.
              </p>
              <DistributorEnquiryForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

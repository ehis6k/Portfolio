import { Code, Globe, Monitor, Smartphone, Plug, Wrench, LucideIcon } from 'lucide-react'
import { getSoftwareServices } from '@/lib/services'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const iconMap: Record<string, LucideIcon> = {
  'static-website': Globe,
  'web-application': Monitor,
  'mobile-app': Smartphone,
  'api-integration': Plug,
  'debugging-fixes': Wrench
}

const Services = () => {
  const softwareServices = getSoftwareServices()

  return (
    <>
      <section id="services" className="on-night flex min-h-[56svh] items-center py-16">
        <div className="container grid items-start gap-x-(--gap-columns) gap-y-10 lg:grid-cols-12">
          <h1 className="lg:col-span-7">Services</h1>
          <div className="lg:col-span-5">
            <p className="lead text-ink-2">
              Software development for websites, apps, APIs, and fixes.
              Ask for pricing based on your project.
            </p>
            <Button asChild size="lg" variant="primary" className="mt-8">
              <Link href="/contact">Get Your Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-(--section-gap-s)">
        <div className="container">
          <h2>Software Development</h2>
          <div className="mt-16 border-b border-rule">
            {softwareServices.map((service) => {
              const Icon = iconMap[service.id] || Code

              return (
                <div
                  key={service.id}
                  className="grid gap-x-(--gap-columns) gap-y-4 border-t border-rule py-10 lg:grid-cols-12"
                >
                  <h3 className="flex gap-4 lg:col-span-5">
                    <Icon className="mt-0.5 size-6 shrink-0 text-teal-ink" aria-hidden="true" />
                    {service.title}
                  </h3>
                  <p className="text-ink lg:col-span-4">{service.description}</p>
                  <ul className="text-sm text-ink-2 max-lg:flex max-lg:flex-wrap max-lg:gap-x-5 lg:col-span-3 lg:space-y-1">
                    {service.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="on-teal py-(--section-gap-s)">
        <div className="container grid items-start gap-x-(--gap-columns) gap-y-10 lg:grid-cols-12">
          <h2 className="lg:col-span-6">Student pricing available</h2>
          <div className="lg:col-span-6">
            <p className="lead">
              I offer lower rates for students and educational projects.
              Email me with what you need and I’ll send a quote.
            </p>
            <Button asChild size="lg" variant="primary" className="mt-8">
              <Link href="/contact">Get Your Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

export default Services

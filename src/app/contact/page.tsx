import Layout from '@/components/layout/Layout'
import ContactForm from '@/components/ui/contact-form'

export default function ContactPage() {
  return (
    <Layout>
      <section 
        className="min-h-svh flex items-center justify-center relative overflow-hidden py-12 md:py-16 lg:py-20 bg-charcoal"
      >
        <div className="w-full max-w-2xl px-4 md:px-6 lg:px-8 mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8 md:mb-12">
            <h1 
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-offwhite"
            >
              Get a <span className="text-teal">quote</span>
            </h1>
            <p 
              className="text-base md:text-lg leading-relaxed max-w-xl mx-auto text-slate-300"
            >
              Fill out the form and I’ll reply with a quote and next steps.
            </p>
          </div>

          {/* Contact Form */}
          <ContactForm hideHeader={true} />
        </div>
      </section>
    </Layout>
  )
}


import Layout from '@/components/layout/Layout'
import ContactForm from '@/components/ui/contact-form'

export default function ContactPage() {
  return (
    <Layout>
      <section className="on-night flex items-center py-10 lg:min-h-screen-under-nav">
        <div className="container grid items-center gap-x-(--gap-columns) gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1>Get a quote</h1>
            <p className="lead mt-6 text-ink-2">
              Fill out the form and I’ll reply with a quote and next steps.
            </p>
          </div>
          <ContactForm hideHeader={true} className="lg:col-span-7" />
        </div>
      </section>
    </Layout>
  )
}

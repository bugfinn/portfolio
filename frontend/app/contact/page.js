import ContactForm from '@/components/sections/ContactForm'
import Dots from '@/components/ui/Dots'

export const metadata = {
  title: 'Contact — Affan',
  description: 'Get in touch with Affan Naveed about cloud infrastructure roles and projects.',
}

export default function ContactPage() {
  return (
    <>
      <h1 className="label">Contact</h1>
      <p className="para">
        I’m open to entry-level cloud infrastructure roles and happy to talk about AWS, infrastructure
        or any of the projects here. Send a message below, or{' '}
        <a href="mailto:affannaveed43@gmail.com" className="s-link">
          email me directly
        </a>
        .
      </p>

      <ContactForm />

      <Dots />
      <h2 className="label">Elsewhere</h2>
      <p>
        <a href="https://github.com/bugfinn" target="_blank" rel="noopener noreferrer" className="s-link">
          GitHub
        </a>
        ,{' '}
        <a
          href="https://www.linkedin.com/in/affan-naveed-b2696237a/"
          target="_blank"
          rel="noopener noreferrer"
          className="s-link"
        >
          LinkedIn
        </a>
        ,{' '}
        <a href="https://x.com/AffanNaveed004" target="_blank" rel="noopener noreferrer" className="s-link">
          X
        </a>
      </p>
    </>
  )
}

'use client'

export default function Contact() {
  const contactLinks = [
    { emoji: '📧', label: 'Email', href: 'mailto:theprateekrao17@gmail.com' },
    { emoji: '💼', label: 'LinkedIn', href: 'https://linkedin.com/in/prateek-rao-9b2a43285' },
    { emoji: '💻', label: 'GitHub', href: 'https://github.com/prateekrao17' },
    { emoji: '💬', label: 'WhatsApp', href: 'https://wa.me/917985015193' },
    { emoji: '📄', label: 'Resume', href: '/resume.pdf' },
    { emoji: '🏅', label: 'Credly', href: 'https://www.credly.com/users/prateek-rao.5058c6ad' },
    { emoji: '🎓', label: 'Coursera', href: 'https://coursera.org' },
  ]

  return (
    <section className="footer-contact" style={{ background: 'var(--gradient-primary)', padding: '2rem 0' }}>
      <div className="text-center mb-4">
        <h2 style={{ color: '#f8fafc', marginBottom: '0.5rem' }}>
          Let's Build Something Together
        </h2>
      </div>
      
      <div className="contact-scroll-container">
        <div className="contact-scroll">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={!link.href.startsWith('/') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="contact-cta"
            >
              <span className="icon text-2xl">{link.emoji}</span>
              <span className="text-xs font-semibold">{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

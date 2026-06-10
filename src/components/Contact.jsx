const contacts = [
  { l: 'Email',   v: 'nobleicedev@gmail.com',    href: 'mailto:nobleicedev@gmail.com' },
  { l: 'TikTok',  v: '@icestudio.dev',             href: 'https://www.tiktok.com/@icestudio.dev' },
  { l: 'GitHub',  v: 'Prince-icewill',             href: 'https://github.com/Prince-icewill' },
  { l: 'Base',    v: 'Lagos, Nigeria — Global',    href: null },
]

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="sec-label reveal" style={{ justifyContent: 'center' }}>Let's Work</div>

        <div className="contact-big reveal">
          START A<br />PROJECT
        </div>

        <p className="contact-note reveal">
          Ready to build something that doesn't beg for attention?
          Tell us what you need. We'll make it cold.
        </p>

        <div className="contact-btns reveal">
          <a href="mailto:nobleicedev@gmail.com" className="btn-p">Send a Message</a>
          <a href="https://www.tiktok.com/@icestudio.dev" target="_blank" rel="noopener noreferrer" className="btn-s">
            Follow on TikTok
          </a>
        </div>

        <div className="contact-row">
          {contacts.map(c => (
            <div key={c.l} className="ci reveal">
              <span className="ci-l">{c.l}</span>
              {c.href
                ? <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="ci-v">{c.v}</a>
                : <span className="ci-v">{c.v}</span>
              }
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

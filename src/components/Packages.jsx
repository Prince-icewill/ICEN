const packages = [
  {
    name: 'FROST',
    sub:  'The Essential Digital Presence',
    desc: 'For businesses stepping into their digital identity. Clean, fast, and built to represent you properly from day one.',
    items: ['Landing page or 1–3 page website', 'Mobile responsive — every device', 'Clean custom design', 'Basic SEO foundation', '2 revision rounds'],
    hot: false,
    email: 'FROST',
  },
  {
    name:  'CRYSTAL',
    sub:   'The Full Digital Experience',
    desc:  'For brands serious about their online presence. A complete, custom-built website that works as hard as you do.',
    items: ['Full multi-page custom website', 'Advanced functionality & interactions', 'Content management system', 'Full brand consistency', '4 revision rounds + 30-day support'],
    hot:   true,
    email: 'CRYSTAL',
  },
  {
    name:  'DIAMOND',
    sub:   'The Complete Digital Ecosystem',
    desc:  'For businesses that refuse to be second. A custom-engineered digital ecosystem that sets you apart permanently.',
    items: ['Custom web app or e-commerce', 'Advanced animations & interactions', 'Full brand integration', 'Priority support & maintenance', 'Dedicated project contact'],
    hot:   false,
    email: 'DIAMOND',
  },
]

export default function Packages() {
  return (
    <section id="packages">
      <div className="wrap">
        <div className="sec-label reveal">Pricing</div>
        <h2 className="sec-title reveal">THE PACKAGES</h2>
        <p className="reveal" style={{ fontSize: '.85rem', fontWeight: 300, lineHeight: 1.8, color: 'var(--grey)' }}>
          Three tiers. One standard. No compromise.
        </p>

        <div className="pkg-grid">
          {packages.map(p => (
            <div key={p.name} className={`pkg reveal${p.hot ? ' hot' : ''}`}>
              {p.hot && <div className="pkg-badge">Most Popular</div>}
              <div className="pkg-name">{p.name}</div>
              <div className="pkg-sub">{p.sub}</div>
              <p className="pkg-desc">{p.desc}</p>
              <ul className="pkg-list">
                {p.items.map(item => <li key={item}>{item}</li>)}
              </ul>
              <a
                href={`mailto:nobleicedev@gmail.com?subject=${p.email} Package Enquiry`}
                className="pkg-btn"
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

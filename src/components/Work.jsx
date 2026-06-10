const projects = [
  { bg: 'w1', cat: 'Luxury E-Commerce',    name: "ORLA'S PLACE",      txt: 'ORLAS',    url: 'https://orlas-place-website-5.vercel.app/' },
  { bg: 'w2', cat: 'Luxury Watch House',   name: 'ICEWRIST®',          txt: 'ICEWRIST', url: 'https://ice-wrist.vercel.app/' },
  { bg: 'w3', cat: 'Premium Fragrance',    name: 'ONI PERFUME',        txt: 'ONI',      url: 'https://oni-perfume.vercel.app' },
  { bg: 'w4', cat: 'Luxury Dining Brand',  name: 'MAISON KANATHA',     txt: 'KANATHA',  url: 'https://v0-maison-kanatha-website.vercel.app/' },
  { bg: 'w5', cat: 'Travel Agency',        name: 'VINGEL TRAVELS',     txt: 'VINGEL',   url: 'https://vingeltravels.com' },
  { bg: 'w6', cat: 'Personal Portfolio',   name: 'NOBLE — PORTFOLIO',  txt: 'NOBLE',    url: 'https://portfolio-wzf8.vercel.app/' },
]

export default function Work() {
  return (
    <section id="work">
      <div className="wrap">
        <div className="work-intro">
          <div>
            <div className="sec-label reveal">Portfolio</div>
            <h2 className="sec-title reveal">SELECTED<br />WORK</h2>
          </div>
          <p className="work-note reveal">
            Every project built under the ICEN name is held to the same standard — the only one we know.
          </p>
        </div>

        <div className="work-grid">
          {projects.map(p => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="wcard reveal"
            >
              <div className={`wcard-bg ${p.bg}`}>
                <div className="wcard-bg-txt">{p.txt}</div>
              </div>
              <div className="wcard-overlay">
                <span className="wcard-cat">{p.cat}</span>
                <div className="wcard-name">{p.name}</div>
                <span className="wcard-link">View Live →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

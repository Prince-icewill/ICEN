const services = [
  { n: '01', name: 'WEBSITE DESIGN & DEVELOPMENT',  desc: 'Full custom builds from the ground up. Engineered to perform, convert, and represent your brand at the highest level.' },
  { n: '02', name: 'LANDING PAGE DEVELOPMENT',       desc: 'Single-page precision for campaigns, launches, and first impressions. Designed to stop the scroll and move the visitor.' },
  { n: '03', name: 'UI / UX DESIGN',                 desc: 'Interfaces people trust before they read a single word. Clean, intuitive, and unmistakably premium.' },
  { n: '04', name: 'BRAND DIGITAL IDENTITY',         desc: 'How your brand shows up across every screen, every platform, every touchpoint. Consistent. Intentional. Yours.' },
  { n: '05', name: 'WEB STRATEGY & CONSULTATION',    desc: "Clarity before we touch a single line of code. We ask what your last agency didn't. Strategy is the foundation." },
  { n: '06', name: 'MAINTENANCE & SUPPORT',          desc: 'We stay in the fight after launch. Updates, optimisation, and technical support so your site never falls behind.' },
]

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="svcs-head">
          <div>
            <div className="sec-label reveal">What We Do</div>
            <h2 className="sec-title reveal">OUR<br />SERVICES</h2>
          </div>
          <p className="svcs-note reveal">
            We don't build websites. We build the digital face your brand deserves.
          </p>
        </div>

        <div className="svcs-grid">
          {services.map(s => (
            <div key={s.n} className="svc reveal">
              <div className="svc-num">{s.n}</div>
              <div className="svc-name">{s.name}</div>
              <p className="svc-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

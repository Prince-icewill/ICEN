export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="sec-label reveal">Our Story</div>
        <h2 className="sec-title reveal">ONE STANDARD.<br />EVERY SCREEN.</h2>

        <div className="about-grid">
          <div className="about-body reveal">
            <p>
              <strong>ICEN was founded by Noble</strong> — a Lagos-born developer who built his
              skills without resources, without connections, and without a safety net. No shortcuts.
              No handouts. Just pressure and the refusal to fold.
            </p>
            <p>
              The name holds the whole story. <strong>Ice</strong> — cold precision, diamond quality,
              calm under pressure, never breaking when the weight comes. <strong>Noble</strong> — the
              character that refuses to beg, the dignity that stays when everything else is stripped away.
            </p>
            <p>
              ICEN was built to prove that <strong>Nigerian talent competes at the highest level.</strong> Not
              eventually. Now.
            </p>

            <div className="stat-grid reveal">
              {[
                { n: '6+',   l: 'Projects Delivered'  },
                { n: '100%', l: 'Client Satisfaction'  },
                { n: '🌍',   l: 'Working Global'       },
                { n: '∞',    l: 'The Standard'         },
              ].map(s => (
                <div key={s.l}>
                  <div className="stat-n">{s.n}</div>
                  <div className="stat-l">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-card reveal">
            <div className="ac-title">THE ICEN PROMISE</div>
            <div className="ac-body">
              "Every client receives the same standard we held ourselves to when no one was watching.
              We bring your best out — with a premium digital presence that tells the world your
              business is different from every competitor."
            </div>
            <div className="ac-tag">Lagos, Nigeria — Working Global</div>
          </div>
        </div>
      </div>
    </section>
  )
}

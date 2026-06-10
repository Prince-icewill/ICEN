const steps = [
  {
    n:    '01',
    title: 'FREEZE',
    tag:   'Discovery & Strategy',
    body:  "We stop the noise before we start. Discovery call. Deep questions. We understand your business, your audience, your goals. We ask what no one else does. We freeze the brief until everything is clear — because a blurry brief produces a blurry product. Nothing gets built until we both know exactly what we're building and why.",
  },
  {
    n:    '02',
    title: 'FOCUS',
    tag:   'Design & Development',
    body:  "Then we build it cold. Design. Development. Iteration. No distractions, no shortcuts, no guesswork. Pure focused execution from wireframe to final product. You see the work at every stage. You give feedback. We refine. The process doesn't end until the product is exactly what it needs to be.",
  },
  {
    n:    '03',
    title: 'ELEVATE',
    tag:   'Launch & Beyond',
    body:  "Then we take you up. Launch. Optimise. Grow. We don't disappear after delivery. We make sure your digital presence performs on every device, in every browser, for every visitor. What gets built under the ICEN name stays sharp long after it leaves our hands.",
  },
]

export default function Process() {
  return (
    <section id="process">
      <div className="wrap">
        <div className="sec-label reveal">How We Work</div>
        <h2 className="sec-title reveal">THREE STEPS.<br />NO COMPROMISE.</h2>

        <div className="proc-steps">
          {steps.map(s => (
            <div key={s.n} className="step reveal">
              <div className="step-n">{s.n}</div>
              <div>
                <div className="step-title">{s.title}</div>
                <div className="step-tag">{s.tag}</div>
                <p className="step-body">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

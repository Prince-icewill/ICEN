const items = ['FREEZE','·','FOCUS','·','ELEVATE','·','BUILT COLD','·','BY DESIGN','·','ICE + NOBLE','·','LAGOS, NIGERIA','·','PREMIUM DIGITAL','·']

export default function Marquee() {
  const html = items.map((t, i) => (
    <span key={i} className={t === '·' ? 'dot' : ''}>{t}</span>
  ))
  return (
    <div className="mq">
      <div className="mq-inner">
        {html}{html}
      </div>
    </div>
  )
}

const services = [
  { number: "01", title: "Creative production", text: "Campaign concepts, paid social creative and video assets built to earn attention and move people to act." },
  { number: "02", title: "Digital experiences", text: "Distinctive websites and landing pages that make your value clear and the next step effortless." },
  { number: "03", title: "Conversion optimisation", text: "A sharper customer journey, stronger messaging and evidence-led improvements to turn more visits into value." },
  { number: "04", title: "Growth strategy", text: "Research, positioning and practical creative direction that connects the bigger picture to the next move." },
];

const principles = [
  ["Clarity before noise", "We find the signal in the complexity, then make it impossible to miss."],
  ["Built around outcomes", "Good-looking is the baseline. Every decision should have a reason to exist."],
  ["Small team. Full intent.", "Senior thinking, direct collaboration and no unnecessary layers between idea and execution."],
];

export default function Home() {
  return (
    <main>
      <header className="nav shell">
        <a className="wordmark" href="#" aria-label="Outwren home">outwren<span>®</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#services">What we do</a>
          <a href="#approach">Approach</a>
        </nav>
        <a className="nav-cta" href="#contact">Start a project <span>↗</span></a>
      </header>

      <section className="hero shell">
        <div className="eyebrow"><span className="live-dot" /> INDEPENDENT CREATIVE & DIGITAL STUDIO</div>
        <h1>Make your<br /><em>next move</em> matter.</h1>
        <div className="hero-bottom">
          <p className="hero-intro">We help ambitious businesses turn attention into action through thoughtful creative, sharper digital experiences and growth built with intent.</p>
          <a className="round-link" href="#about" aria-label="Scroll to discover">↓</a>
          <p className="hero-index">STRATEGY&nbsp; / &nbsp;CREATIVE&nbsp; / &nbsp;GROWTH<br />WORKING EVERYWHERE</p>
        </div>
        <div className="hero-rule"><span>INDEPENDENT BY DESIGN</span><span>EST. FOR WHAT&apos;S NEXT</span></div>
      </section>

      <section className="statement" id="about">
        <div className="shell statement-inner">
          <p className="section-label">01 / THE OUTWREN POINT OF VIEW</p>
          <h2>Good businesses don&apos;t need more noise. They need <em>better moves.</em></h2>
          <div className="statement-copy">
            <p>The internet is crowded. Attention is expensive. And being good at what you do is no longer enough to stand apart.</p>
            <p>Outwren brings strategy, creative and digital execution into one focused practice — helping businesses communicate with clarity and convert with confidence.</p>
          </div>
        </div>
      </section>

      <section className="services shell" id="services">
        <div className="section-heading">
          <p className="section-label">02 / WHAT WE DO</p>
          <p className="section-note">A connected set of capabilities.<br />One clear direction: forward.</p>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-row" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="service-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="approach" id="approach">
        <div className="shell approach-inner">
          <div>
            <p className="section-label">03 / HOW WE THINK</p>
            <h2>Intentional<br /><em>by nature.</em></h2>
          </div>
          <div className="principles">
            {principles.map(([title, text], index) => (
              <article className="principle" key={title}>
                <span>0{index + 1}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact shell" id="contact">
        <p className="section-label">04 / HAVE SOMETHING IN MIND?</p>
        <h2>Let&apos;s make<br />something <em>matter.</em></h2>
        <div className="contact-bottom">
          <p>Tell us where you want to go.<br />We&apos;ll help you work out the next move.</p>
          <a className="contact-link" href="mailto:hello@outwren.com">Start a conversation <span>↗</span></a>
        </div>
      </section>

      <footer className="footer shell">
        <a className="wordmark" href="#">outwren<span>®</span></a>
        <p>Independent thinking. Intentional execution.</p>
        <span>© {new Date().getFullYear()} OUTWREN STUDIO</span>
      </footer>
    </main>
  );
}

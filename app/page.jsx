const channels = [
  { name: "Meta", detail: "Facebook · Instagram", code: "01" },
  { name: "TikTok", detail: "Discovery · Short-form video", code: "02" },
  { name: "Google", detail: "Search · Shopping · YouTube", code: "03" },
  { name: "Microsoft", detail: "Search · Audience network", code: "04" },
];
const capabilities = [
  { number: "01", title: "Social growth", description: "A clear social strategy, consistent publishing and platform-native content designed to build attention, trust and demand.", tags: ["Strategy", "Content systems", "Publishing", "Community"] },
  { number: "02", title: "Performance advertising", description: "Paid campaigns built around the customer, the offer and the economics of the business — then measured, tested and improved.", tags: ["Meta Ads", "TikTok Ads", "Google Ads", "Microsoft Ads"] },
  { number: "03", title: "Creative production", description: "Distinctive campaign concepts, product storytelling, social assets and short-form video made to earn attention and move people to act.", tags: ["Campaign concepts", "Video ads", "Social creative", "Ad variations"] },
  { number: "04", title: "Conversion & retention", description: "A closer look at the moments between discovery and purchase — from stronger offers and follow-up to repeat-customer campaigns.", tags: ["Customer journey", "Retargeting", "Email & messaging", "Retention"] },
];
const process = [
  ["Understand", "We learn the business, its audience, offer and commercial goals before choosing a channel or creative direction."],
  ["Find the opportunity", "We identify the strongest audience, message and customer-journey opportunities worth testing."],
  ["Create & activate", "We develop the creative and launch an agreed channel mix with clear budgets, tracking and guardrails."],
  ["Measure & improve", "We read the signals, learn from performance and make the next round of decisions with evidence."],
];
function Arrow() { return <span aria-hidden="true" className="arrow">↗</span>; }
export default function Home() {
  return (
    <main>
      <header className="site-header wrap">
        <a className="brand" href="#top" aria-label="Outwren home">outwren<span>®</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#capabilities">Capabilities</a><a href="#channels">Platforms</a><a href="#approach">Approach</a>
        </nav>
        <a className="header-cta" href="mailto:hello@outwren.com?subject=Let%27s%20talk%20growth">Discuss a project <Arrow /></a>
      </header>
      <section className="hero wrap" id="top">
        <div className="hero-kicker"><span className="signal" /> INDEPENDENT GROWTH & CREATIVE PARTNER</div>
        <div className="hero-main">
          <h1>Make attention<br /><em>mean something.</em></h1>
          <div className="hero-aside">
            <p>We bring social growth, performance advertising and high-impact creative together to help ambitious brands move from being seen to being chosen.</p>
            <a className="text-link" href="#capabilities">Explore what we do <Arrow /></a>
          </div>
        </div>
        <div className="hero-bottomline"><span>STRATEGY / CREATIVE / PERFORMANCE</span><span>BUILT FOR WHAT&apos;S NEXT</span></div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-core"><span>OW</span></div>
          <div className="art-label label-top">ATTENTION → ACTION</div>
          <div className="art-label label-bottom">A MORE INTENTIONAL WAY TO GROW</div>
          <div className="art-index">01—04</div>
        </div>
      </section>
      <section className="intro-band" id="about">
        <div className="wrap intro-grid">
          <p className="eyebrow">01 / THE OUTWREN POINT OF VIEW</p>
          <div>
            <h2>Growth is not one big idea. It&apos;s <em>many good decisions,</em> made consistently.</h2>
            <div className="intro-copy">
              <p>More content is not always the answer. More ad spend is not always the answer. The work starts by understanding what will make a difference to the business and the people it wants to reach.</p>
              <p>Outwren connects strategy, creative and campaign execution in one focused partnership — with technology doing the heavy lifting and clear thinking guiding the work.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="capabilities wrap" id="capabilities">
        <div className="section-top"><p className="eyebrow">02 / WHAT WE DO</p><p className="section-aside">One connected growth practice.<br />Built around your next move.</p></div>
        <div className="capability-list">
          {capabilities.map((item) => (
            <article className="capability" key={item.number}>
              <span className="cap-number">{item.number}</span>
              <div className="cap-title"><h3>{item.title}</h3></div>
              <div className="cap-detail"><p>{item.description}</p><ul>{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></div>
              <span className="cap-arrow"><Arrow /></span>
            </article>
          ))}
        </div>
      </section>
      <section className="platform-section" id="channels">
        <div className="wrap">
          <div className="section-top"><p className="eyebrow">03 / WHERE WE ACTIVATE</p><p className="section-aside">The right channel mix depends<br />on your customer and objective.</p></div>
          <div className="platform-heading"><h2>Every platform<br />has a <em>purpose.</em></h2><p>We plan across the platforms that matter to your audience. We do not force every brand into every channel.</p></div>
          <div className="platform-grid">
            {channels.map((channel) => (
              <article className="platform-card" key={channel.name}><span>{channel.code}</span><h3>{channel.name}<Arrow /></h3><p>{channel.detail}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="approach wrap" id="approach">
        <div className="section-top"><p className="eyebrow">04 / HOW WE WORK</p><p className="section-aside">Clear thinking.<br />Disciplined execution.</p></div>
        <div className="approach-grid">
          <h2>Built to learn.<br /><em>Made to move.</em></h2>
          <div className="process-list">
            {process.map(([title, description], index) => (
              <article className="process-item" key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></article>
            ))}
          </div>
        </div>
      </section>
      <section className="guardrail-band">
        <div className="wrap guardrail-inner">
          <p className="eyebrow">TECHNOLOGY, WITH INTENTION</p>
          <h2>AI-powered behind the scenes.<br /><em>Business-minded at every step.</em></h2>
          <p>We use modern AI and automation to accelerate research, creative production and reporting. Every engagement is shaped by a clear strategy, brand standards and agreed approval controls.</p>
        </div>
      </section>
      <section className="contact wrap" id="contact">
        <p className="eyebrow">05 / START A CONVERSATION</p>
        <h2>Ready for a<br />better <em>next move?</em></h2>
        <div className="contact-row"><p>Tell us what you are building, what is getting in the way and where you want to go.</p><a className="contact-button" href="mailto:hello@outwren.com?subject=Outwren%20project%20enquiry">Talk to Outwren <Arrow /></a></div>
      </section>
      <footer className="footer wrap">
        <a className="brand" href="#top">outwren<span>®</span></a><p>Independent thinking. Intentional growth.</p><span>© {new Date().getFullYear()} OUTWREN</span>
      </footer>
    </main>
  );
}

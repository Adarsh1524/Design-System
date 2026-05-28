/* ===================================================================
   Sukudo Studios — Marketing Site UI Kit (components)
   All components export to window so the entry script can use them.
   =================================================================== */

const { useState } = React;

/* ---------- atoms --------------------------------------------------- */

function Eyebrow({ children }) {
  return <div className="eyebrow">{children}</div>;
}

function GradText({ children }) {
  return <span className="grad">{children}</span>;
}

function Button({ children, variant = "primary", size, href, onClick }) {
  const cls = `btn btn-${variant} ${size === "lg" ? "btn-lg" : ""}`.trim();
  if (href) return <a className={cls} href={href} onClick={onClick}>{children}</a>;
  return <button className={cls} onClick={onClick}>{children}</button>;
}

/* ---------- header -------------------------------------------------- */

function SiteHeader({ active = "Home" }) {
  const items = ["Home", "Services", "Languages", "Work", "About"];
  return (
    <header className="site-header">
      <div className="container inner">
        <a className="logo" href="#">
          <img src="../../assets/logo-monogram.svg" alt="Sukudo Studios" />
          <span>Sukudo Studios</span>
        </a>
        <nav>
          {items.map(i => (
            <a key={i} href="#" className={active === i ? "active" : ""}>{i}</a>
          ))}
        </nav>
        <div className="spacer" />
        <span className="lang-pill">🌐 EN</span>
        <Button variant="primary" href="#contact">Book a sample dub</Button>
      </div>
    </header>
  );
}

/* ---------- hero ---------------------------------------------------- */

function Hero() {
  // 30-cell flag soup — single-char flag emoji used only as background
  // texture, never as foreground iconography (per brand rules).
  const flags = "🇮🇳 🇺🇸 🇯🇵 🇰🇷 🇫🇷 🇩🇪 🇪🇸 🇧🇷 🇵🇹 🇮🇹 🇨🇳 🇮🇩 🇹🇷 🇵🇱 🇻🇳 🇸🇦 🇷🇺 🇲🇽 🇳🇱 🇸🇪 🇫🇮 🇳🇴 🇺🇦 🇮🇱 🇿🇦 🇦🇺 🇬🇧 🇨🇦 🇦🇷 🇪🇬".split(" ");
  return (
    <section className="hero">
      <div className="container grid">
        <div>
          <Eyebrow>Dubbing • Subtitles • Localization</Eyebrow>
          <h1 className="h-display" style={{ marginTop: 18 }}>
            Your next <GradText>10M views</GradText><br/>
            are trapped behind a<br/>
            <GradText>language barrier</GradText>.
          </h1>
          <p className="body-lg lead">
            One story, many languages. A premium localization partner built for high-volume content teams — micro-drama, OTT, YouTube, films.
          </p>
          <div className="ctas">
            <Button variant="primary" size="lg" href="#contact">Book a sample dub</Button>
            <Button variant="ghost" size="lg" href="#work">▶ Watch reel</Button>
          </div>
          <div className="stats">
            <div className="stat"><div className="v">40+</div><div className="l">Languages</div></div>
            <div className="stat"><div className="v">3–5d</div><div className="l">TAT</div></div>
            <div className="stat"><div className="v">300+</div><div className="l">Team</div></div>
            <div className="stat"><div className="v">2017</div><div className="l">Founded</div></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="flag-grid">
            {flags.map((f, i) => <div key={i} className="f">{f}</div>)}
          </div>
          <div className="overlay">
            <div className="ring">
              <span className="ring-globe">🌐</span>
              <span className="ring-label" style={{ top: -22 }}>Your global dubbing partner</span>
            </div>
            <div className="lang-count">
              <b>50+</b><span>Languages</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- why us (6 card grid) ------------------------------------ */

function WhySection() {
  const items = [
    { ic: "⟶", t: "High Volume, Fast Delivery", p: "3–5 day turnaround on episodes — depending on volume, never on excuses." },
    { ic: "↺", t: "Hassle-Free Revisions", p: "Errors and tweaks resolved rapidly. No long back-and-forth chains." },
    { ic: "★", t: "Studio-Grade, Accessible", p: "Premium output while staying budget-friendly and transparent." },
    { ic: "⌂", t: "Human, In-House Team", p: "Voice artists, writers, engineers under one roof — emotions intact." },
    { ic: "◐", t: "Deep Localisation", p: "Slang, cultural references, natural dialogue tailored for every market." },
    { ic: "⛨", t: "TPN-Certified & Secure", p: "Trusted, professional workflows for sensitive unreleased content." },
  ];
  return (
    <section className="bx">
      <div className="container">
        <Eyebrow>Why Sukudo Studios</Eyebrow>
        <h2 className="h2 title" style={{ marginTop: 14 }}>
          Six reasons content teams <GradText>stay</GradText>.
        </h2>
        <div className="why-grid">
          {items.map((c) => (
            <div className="why-card" key={c.t}>
              <div className="ic">{c.ic}</div>
              <h4>{c.t}</h4>
              <p>{c.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- who we serve ------------------------------------------- */

function WhoSection() {
  const items = [
    { n: "01", t: "Micro / Vertical Drama Platforms", p: "High-volume episodic drops, multi-language release support, tight timelines + repeatable QC." },
    { n: "02", t: "OTT Platforms & Studios", p: "Series localization at scale, platform-ready deliverables, secure structured approvals." },
    { n: "03", t: "YouTubers / Creator Networks", p: "Fast voiceover & subtitles, multi-language channel expansion, thumbnail & title support." },
    { n: "04", t: "Film & Production Houses", p: "Dubbing + subtitles for releases, dialogue edit / sound post, M&E + delivery coordination." },
  ];
  return (
    <section className="bx" id="services">
      <div className="container">
        <Eyebrow>Who We Serve</Eyebrow>
        <h2 className="h2 title" style={{ marginTop: 14 }}>
          Built for teams shipping content at <GradText>speed</GradText>.
        </h2>
        <div className="who-grid">
          {items.map((c) => (
            <div className="who-card" key={c.n}>
              <div className="n">{c.n}</div>
              <h3>{c.t}</h3>
              <p>{c.p}</p>
              <span className="arrow">→</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- pipeline ----------------------------------------------- */

function PipelineSection() {
  const steps = [
    { lbl: "Script", pos: "above" },
    { lbl: "Dubbing", pos: "below" },
    { lbl: "Subtitles", pos: "above" },
    { lbl: "Editing", pos: "below" },
    { lbl: "Mix & Master", pos: "above" },
    { lbl: "QC", pos: "below" },
  ];
  return (
    <section className="bx">
      <div className="container">
        <Eyebrow>How we deliver</Eyebrow>
        <h2 className="h2 title" style={{ marginTop: 14 }}>
          From your content <GradText>to delivery</GradText>, on rails.
        </h2>
        <div className="pipeline">
          <div className="steps">
            <div className="pipe-step cap"><div className="dot">▶</div><div className="lbl">Your<br/>Content</div></div>
            {steps.map(s => (
              <div className={`pipe-step ${s.pos}`} key={s.lbl}>
                <div className="dot" />
                <div className="lbl">{s.lbl}</div>
              </div>
            ))}
            <div className="pipe-step cap"><div className="dot">●</div><div className="lbl">Delivery</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- comparison --------------------------------------------- */

function CompareSection() {
  return (
    <section className="bx">
      <div className="container">
        <Eyebrow>How we compare</Eyebrow>
        <h2 className="h2 title" style={{ marginTop: 14 }}>
          Localization breaks at volume — <GradText>unless built for it</GradText>.
        </h2>
        <div className="compare-card">
          <div className="compare-row">
            <span>Capability</span>
            <span>Sukudo Studios</span>
            <span>Generalist Vendor</span>
            <span>Marketplace</span>
          </div>
          <div className="compare-row">
            <span className="lbl">Turnaround</span>
            <span className="cell"><span className="dot s"/>3–5 days</span>
            <span className="cell"><span className="dot w"/>2 weeks</span>
            <span className="cell"><span className="dot e"/>6+ weeks</span>
          </div>
          <div className="compare-row">
            <span className="lbl">Voice continuity</span>
            <span className="cell"><span className="dot s"/>Repeatable casting</span>
            <span className="cell"><span className="dot w"/>Best-effort</span>
            <span className="cell"><span className="dot e"/>Episode-by-episode</span>
          </div>
          <div className="compare-row">
            <span className="lbl">QC discipline</span>
            <span className="cell"><span className="dot s"/>Structured</span>
            <span className="cell"><span className="dot w"/>Ad-hoc</span>
            <span className="cell"><span className="dot e"/>None</span>
          </div>
          <div className="compare-row">
            <span className="lbl">Security</span>
            <span className="cell"><span className="dot s"/>TPN-certified</span>
            <span className="cell"><span className="dot w"/>NDA only</span>
            <span className="cell"><span className="dot e"/>Open marketplace</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- languages ---------------------------------------------- */

function LanguagesSection() {
  const dub = ["Hindi","Tamil","Telugu","Bengali","English","Spanish","Portuguese","French","German","Russian","Chinese","Japanese","Korean","Arabic","Polish","Vietnamese","Turkish","Italian"];
  const sub = ["Portuguese","Japanese","Polish","Spanish","German","French","Korean","Turkish","Chinese","Vietnamese","Italian","Indonesian","Filipino","Ukrainian","Dutch","Romanian","Finnish","Hebrew"];
  return (
    <section className="bx" id="languages">
      <div className="container">
        <Eyebrow>Coverage</Eyebrow>
        <h2 className="h2 title" style={{ marginTop: 14 }}>
          <GradText>40+ languages</GradText>, Indian + global.
        </h2>
        <div className="lang-card">
          <div className="lang-section">
            <h4>Dubbing</h4>
            <div className="lang-grid">{dub.map(l => <span key={l}>{l}</span>)}</div>
          </div>
          <div className="lang-section">
            <h4>Subtitling &amp; Proof Reading</h4>
            <div className="lang-grid">{sub.map(l => <span key={l}>{l}</span>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- leadership --------------------------------------------- */

function LeadershipSection() {
  const team = [
    { initials: "PS", name: "Prashant Srivastava", title: "CEO, Founder" },
    { initials: "HK", name: "Harpreet Kaur", title: "COO" },
    { initials: "RP", name: "Ravindar Pal", title: "Managing Director" },
  ];
  return (
    <section className="bx" id="about">
      <div className="container">
        <Eyebrow>Our Leadership</Eyebrow>
        <h2 className="h2 title" style={{ marginTop: 14 }}>The people behind the studio.</h2>
        <div className="leader-grid">
          {team.map(m => (
            <div className="leader-card" key={m.name}>
              <div className="avatar">{m.initials}</div>
              <h4>{m.name}</h4>
              <p>{m.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- final CTA ---------------------------------------------- */

function FinalCTA() {
  return (
    <section className="bx" id="contact">
      <div className="container">
        <div className="final-cta">
          <Eyebrow>Ready to ship native</Eyebrow>
          <h2 className="h-display" style={{ fontSize: 80, margin: "18px 0 16px" }}>
            What are you <GradText>waiting for</GradText>?
          </h2>
          <p className="body-lg" style={{ maxWidth: 640, margin: "0 auto" }}>
            Late dubs don't win. Send us your platform — we'll send back a custom localization roadmap.
          </p>
          <div className="pill-cta">
            💬 Comment <b><GradText>"Sample"</GradText></b> and we will send a custom localization roadmap for your platform.
          </div>
          <div style={{ marginTop: 32 }}>
            <Button variant="primary" size="lg" href="mailto:business@sukudostudios.com">
              ▶ business@sukudostudios.com
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- footer ------------------------------------------------- */

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="brand">
              <img src="../../assets/logo-monogram.svg" alt="" />
              <b>Sukudo Studios</b>
            </div>
            <p className="body" style={{ fontSize: 13, maxWidth: 280 }}>
              One story, many languages. Premium dubbing, subtitling & localization for high-volume content teams.
            </p>
          </div>
          <div className="col">
            <h5>Services</h5>
            <a href="#">Dubbing</a>
            <a href="#">Subtitling</a>
            <a href="#">Localization</a>
            <a href="#">Sound Post</a>
          </div>
          <div className="col">
            <h5>Company</h5>
            <a href="#">About</a>
            <a href="#">Leadership</a>
            <a href="#">Sister Brands</a>
            <a href="#">Careers</a>
          </div>
          <div className="col">
            <h5>Contact</h5>
            <a href="mailto:business@sukudostudios.com">business@sukudostudios.com</a>
            <a href="tel:+919717101720">+91 9717 101 720</a>
            <a href="#">Delhi, India</a>
          </div>
        </div>
        <div className="copy">
          <span>© 2026 Sukudo Group. All rights reserved.</span>
          <span>TPN-certified • ISO-aligned workflows</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------- export ------------------------------------------------- */

Object.assign(window, {
  Eyebrow, GradText, Button,
  SiteHeader, Hero,
  WhySection, WhoSection, PipelineSection, CompareSection,
  LanguagesSection, LeadershipSection, FinalCTA, SiteFooter,
});

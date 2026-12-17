import { site } from "@repo/config";
import {
  enquiryMailto,
  heroChips,
  instagramProfile,
  metrics,
  orderedProfiles,
  particulars,
  reels,
} from "./content";
import { ArrowUpRight, ProfileIcon } from "./icons";

const firstName = site.name.split(" ")[0] ?? site.name;

function SectionHeading({
  number,
  eyebrow,
  title,
  note,
}: {
  number: string;
  eyebrow: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="section-number">{number}</span>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {note ? <p>{note}</p> : null}
    </div>
  );
}

export default function LinksPage() {
  return (
    <main className="site-shell">
      <a className="skip-link" href="#top">
        Skip to content
      </a>

      <header className="topbar">
        <a className="wordmark" href={site.linksOrigin} aria-label={`${site.brand} home`}>
          ash<span>BYTES</span>
        </a>
        <nav aria-label="On this page">
          <a href="#particulars">Particulars</a>
          <a href="#reels">Reels</a>
          <a href="#platforms">Platforms</a>
          <a href="#enquiries">Enquiries</a>
        </nav>
        <a className="talk-button" href={enquiryMailto}>
          Enquire <ArrowUpRight size={15} />
        </a>
      </header>

      <div className="page-wrap" id="top">
        <section className="hero" aria-labelledby="profile-title">
          <div className="portrait-wrap">
            <img className="portrait" src={site.photo} alt={`Portrait of ${site.name}`} />
            <span className="portrait-index">
              {site.brand} <span>—</span> 2026
            </span>
          </div>
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow">
              <i /> CREATOR PROFILE — {site.brand.toUpperCase()}
            </div>
            <h1 id="profile-title">{site.name}</h1>
            <div className="chips">
              {heroChips.map((chip) => (
                <a className="chip" href={chip.href} target="_blank" rel="noopener noreferrer" key={chip.id}>
                  {chip.label} <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
            <p className="bio">
              A single place for the platforms, reels, and conversations
              <br className="desktop-break" /> that make up {site.brand}.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#enquiries">
                Enquire about {firstName} <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="stats" aria-label="Signals">
          {metrics.map((metric) => (
            <div className="stat" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </section>

        <section className="content-section particulars" id="particulars">
          <SectionHeading number="01" eyebrow="THE PARTICULARS" title="At a glance." />
          <div className="details-grid">
            {particulars.map((row) => (
              <div className="detail" key={row.label}>
                <span>{row.label}</span>
                <strong>
                  {row.href ? <a href={row.href}>{row.value}</a> : row.value}
                </strong>
              </div>
            ))}
          </div>
        </section>

        <section className="content-section reels-section" id="reels">
          <SectionHeading
            number="02"
            eyebrow="INSTAGRAM PORTFOLIO"
            title="The reel shelf."
            note={reels.length > 0 ? `${reels.length} REELS  ·  CURATED POSTS` : "REELS WILL APPEAR HERE ONCE LINKS ARE ADDED"}
          />
          {reels.length > 0 ? (
            <div className="reel-grid">
              {reels.map((reel, index) => (
                <a className="reel-card" href={reel.href} target="_blank" rel="noopener noreferrer" key={reel.id}>
                  <div className="reel-image">
                    {reel.image ? <img src={reel.image} alt={reel.title} /> : <span className="reel-placeholder">{reel.label}</span>}
                    <span className="play-button"><ArrowUpRight size={16} /></span>
                    <span className="campaign-number">0{index + 1}</span>
                  </div>
                  <div className="campaign-meta"><span>{reel.label}</span><span>{reel.date ?? "INSTAGRAM"}</span></div>
                  <h3>{reel.title}</h3>
                </a>
              ))}
            </div>
          ) : (
            <div className="reel-empty">
              <span className="reel-empty-index">01</span>
              <div>
                <h3>Your reels go here.</h3>
                <p>Add approved Instagram reel URLs to the local content model when they are ready.</p>
              </div>
              <a className="outline-button" href={instagramProfile.url} target="_blank" rel="noopener noreferrer">
                Open Instagram <ArrowUpRight size={16} />
              </a>
            </div>
          )}
        </section>

        <section className="content-section same-creator" id="platforms">
          <SectionHeading number="03" eyebrow="SAME CREATOR" title="Also on other platforms." />
          {site.meldProducts.map((name) => (
            <a className="creator-row" key={name} href={"https://github.com/AshishBytes/" + name}>
              <div className="mini-avatar" aria-hidden="true">M</div>
              <div><span>MELD BY ASHISHBYTES</span><strong>{name}</strong></div>
              <strong className="creator-followers">GitHub ↗</strong>
            </a>
          ))}
          {orderedProfiles.map((profile) => (
            <a
              className="creator-row"
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              key={profile.id}
            >
              <div className="mini-avatar">
                <ProfileIcon icon={profile.icon} />
              </div>
              <div>
                <span>{profile.label.toUpperCase()}</span>
                <strong>
                  {site.name} <span className="muted">· on {profile.label}</span>
                </strong>
              </div>
              <strong className="creator-followers">
                {profile.handle} <small>HANDLE</small>
              </strong>
              <span className="row-arrow">
                <ArrowUpRight size={18} />
              </span>
            </a>
          ))}
        </section>

        <section className="enquiry" id="enquiries">
          <div className="enquiry-left">
            <div className="eyebrow">
              <span className="section-number">04</span> ENQUIRIES
            </div>
            <h2>
              Book
              <br />
              <em>{firstName}.</em>
            </h2>
            <p>Opens your email app to {site.email}. There is no talent desk in front of this page.</p>
            <a className="primary-button" href={enquiryMailto}>
              Start an enquiry <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="manager-card">
            <div className="manager-icon">
              <ArrowUpRight size={18} />
            </div>
            <span className="eyebrow">DIRECT LINE</span>
            <h3>
              Write to
              <br />
              {site.name}.
            </h3>
            <p>One thread for collaborations, availability, and anything you want to build.</p>
            <a href={`mailto:${site.email}`}>
              {site.email} <ArrowUpRight size={14} />
            </a>
          </div>
        </section>
      </div>

      <footer className="footer" id="footer">
        <a className="wordmark" href={site.linksOrigin}>
          ash<span>BYTES</span>
        </a>
        <p>
          Instagram portfolio · reels and social links.
          <br />
          Find Ashish around the web.
        </p>
        <a href={enquiryMailto}>
          LET&apos;S MAKE SOMETHING MOVE <ArrowUpRight size={14} />
        </a>
        <span>UPDATED {site.lastUpdated.toUpperCase()}</span>
      </footer>
    </main>
  );
}

import { site } from "@repo/config";
import {
  destinations,
  enquiryMailto,
  featuredPlatform,
  heroChips,
  metrics,
  otherPlatforms,
  particulars,
  sections,
} from "./content";
import { ArrowIcon, ProfileIcon } from "./icons";

export default function LinksPage() {
  return (
    <>
      <a className="skip-link" href="#profile">
        Skip to content
      </a>

      <header className="masthead">
        <a className="wordmark" href={site.linksOrigin}>
          ash<span>.</span>
        </a>
        <nav className="section-nav" aria-label="On this page">
          {sections.map((section) => (
            <a href={`#${section.id}`} key={section.id}>
              {section.label}
            </a>
          ))}
        </nav>
        <a className="masthead-enquire" href={enquiryMailto}>
          Enquire
        </a>
      </header>

      <main className="page">
        <section className="hero" id="profile" aria-labelledby="profile-title">
          <figure className="portrait-stage">
            <img
              className="portrait"
              src={site.photo}
              alt={`Portrait of ${site.name}`}
              width="480"
              height="600"
            />
          </figure>

          <div className="hero-copy">
            <p className="kicker">
              <span>Creator profile</span>
              <span aria-hidden="true">/</span>
              <span>{site.brand}</span>
            </p>
            <h1 id="profile-title">{site.name}</h1>
            <p className="hero-tagline">{site.tagline}</p>
            <p className="hero-note">
              A single place for the platforms, work, and conversations that make up {site.brand}.
            </p>

            <ul className="chip-row">
              {heroChips.map((chip) => (
                <li key={chip.id}>
                  <a href={chip.href} target="_blank" rel="noopener noreferrer">
                    {chip.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="hero-actions">
              <a className="action action--primary" href={enquiryMailto}>
                <span>Start a conversation</span>
                <ArrowIcon />
              </a>
              <a className="action" href={site.origin} target="_blank" rel="noopener noreferrer">
                <span>Open portfolio</span>
                <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <section className="metric-tape" aria-labelledby="signals-title">
          <h2 id="signals-title" className="visually-hidden">
            Signals
          </h2>
          <ul>
            {metrics.map((metric) => (
              <li key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="block" id="particulars" aria-labelledby="particulars-title">
          <header className="block-head">
            <h2 id="particulars-title">
              At a <em>glance.</em>
            </h2>
          </header>
          <dl className="particulars">
            {particulars.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>
                  {"href" in row && row.href ? (
                    <a href={row.href}>{row.value}</a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="block" id="destinations" aria-labelledby="destinations-title">
          <header className="block-head block-head--split">
            <h2 id="destinations-title">
              Where the work <em>lives.</em>
            </h2>
            <p className="block-lede">Canonical destinations from shared profile data — not a campaign reel.</p>
          </header>
          <ol className="work-grid">
            {destinations.map((item) => (
              <li key={item.id}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  <span className={`work-media work-media--${item.visual}`}>
                    {item.visual === "photo" ? (
                      <img src={site.photo} alt="" width="640" height="800" />
                    ) : null}
                  </span>
                  <span className="work-copy">
                    <span className="work-kicker">{item.kicker}</span>
                    <span className="work-title">{item.title}</span>
                    <span className="work-detail">{item.detail}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="block" id="platforms" aria-labelledby="platforms-title">
          <header className="block-head block-head--split">
            <h2 id="platforms-title">
              Also on <em>other platforms.</em>
            </h2>
          </header>
          <div className="platform-stage">
            <a
              className="platform-feature"
              href={featuredPlatform.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={site.photo} alt="" width="640" height="800" />
              <span>
                <span className="platform-label">{featuredPlatform.label}</span>
                <span className="platform-handle">{featuredPlatform.handle}</span>
              </span>
            </a>
            <nav className="platform-list" aria-label="More platforms">
              {otherPlatforms.map((profile) => (
                <a
                  href={profile.url}
                  key={profile.id}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="platform-icon">
                    <ProfileIcon icon={profile.icon} />
                  </span>
                  <span>
                    <span className="platform-label">{profile.label}</span>
                    <span className="platform-handle">{profile.handle}</span>
                  </span>
                  <ArrowIcon />
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="block contact" id="contact" aria-labelledby="contact-title">
          <header className="block-head">
            <h2 id="contact-title">
              Book a <em>conversation.</em>
            </h2>
            <p className="block-lede">
              Opens your email app to {site.email}. There is no talent desk in front of this page.
            </p>
          </header>
          <div className="enquire-card">
            <p className="enquire-kicker">Direct line</p>
            <p className="enquire-copy">One thread for work, availability, and anything you want to build.</p>
            <a className="action action--primary action--wide" href={enquiryMailto}>
              <span>Write to {site.name}</span>
              <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer className="colophon">
        <span>{site.brand}</span>
        <span className="colophon-rule" aria-hidden="true" />
        <span>Updated {site.lastUpdated}</span>
      </footer>
    </>
  );
}

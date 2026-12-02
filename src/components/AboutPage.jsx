import { founders, stats } from "../data/content";
import "./AboutPage.css";

export default function AboutPage() {
  return (
    <main className="about-page">
      {/* Hero banner */}
      <section className="about-hero">
        <div className="container about-hero__inner">
          <span className="eyebrow">About us</span>
          <h1 className="about-hero__title">
            Research Before Recommendation.<br />
            <span className="about-hero__accent">Wealth Creation Through Discipline.</span>
          </h1>
          <p className="about-hero__lead">
            Aktineu is a research-driven wealth management firm committed to
            helping individuals, families and businesses make informed investment
            decisions.
          </p>
        </div>
        <div className="about-hero__bg" aria-hidden="true" />
      </section>

      {/* Philosophy */}
      <section className="about-philosophy section-band--white">
        <div className="container about-philosophy__inner">
          <div className="about-philosophy__text">
            <span className="eyebrow">Our philosophy</span>
            <h2 className="section-title">
              Disciplined investing, built around you
            </h2>
            <p>
              We believe wealth creation is not about chasing the latest
              investment trend or selecting products based on short-term
              performance. It is about understanding an investor's financial
              objectives, constructing a well-diversified portfolio and making
              disciplined investment decisions over time.
            </p>
            <p>
              At Aktineu, we follow a research-first approach to investment
              selection. Every investment recommendation is evaluated through a
              structured process that considers asset allocation, risk,
              valuation, investment strategy and suitability.
            </p>
            <p>
              We cater to investors who value informed decision-making,
              personalised attention and a structured approach to managing their
              wealth.
            </p>
          </div>
          <div className="about-philosophy__pillars">
            {[
              { step: "01", title: "Understand the investor" },
              { step: "02", title: "Research the opportunity" },
              { step: "03", title: "Build the portfolio" },
              { step: "04", title: "Monitor the journey" },
            ].map((p) => (
              <div key={p.step} className="about-pillar">
                <span className="about-pillar__step">{p.step}</span>
                <span className="about-pillar__title">{p.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="about-stats">
        <div className="container about-stats__inner">
          {stats.map((s) => (
            <div
              key={s.label}
              className={`about-stat${s.highlight ? " about-stat--highlight" : ""}`}
            >
              <span className="about-stat__value">{s.value}</span>
              <span className="about-stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Founders */}
      <section className="about-founders section-band--white">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">The team</span>
            <h2 className="section-title">The people behind Aktineu</h2>
            <p>
              Built by professionals who believe investment decisions should be
              disciplined, research-driven, and always aligned with your goals.
            </p>
          </header>

          <div className="about-founders__grid">
            {founders.map((founder) => (
              <div key={founder.name} className="about-founder-card card">
                <div className="about-founder-card__top">
                  <div className="about-founder-card__avatar" aria-hidden="true">
                    {founder.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <div className="about-founder-card__meta">
                    <h3 className="about-founder-card__name">{founder.name}</h3>
                    <span className="about-founder-card__role">{founder.role}</span>
                  </div>
                </div>
                <p className="about-founder-card__bio">{founder.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="about-mission">
        <div className="container about-mission__inner">
          <div className="about-mission__card">
            <span className="eyebrow">Our commitment</span>
            <blockquote className="about-mission__quote">
              We aim to build long-term relationships with our clients by
              placing their financial interests and investment objectives at the
              centre of our approach.
            </blockquote>
            <p className="about-mission__sub">
              Our offerings span Mutual Funds, GIFT City Funds, Portfolio
              Management Services (PMS), Alternative Investment Funds (AIF) and
              Fixed Income Instruments — evaluated with the same research-first
              discipline.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

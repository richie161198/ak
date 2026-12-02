import { founders } from "../data/content";
import "./FounderSection.css";

export default function FounderSection() {
  return (
    <section className="founders section-band--white" id="founders">
      <div className="container">
        <header className="section-header">
          <span className="eyebrow">The team</span>
          <h2 className="section-title">The people behind Aktineu</h2>
          <p>
            Built by professionals who believe investment decisions should be
            disciplined, research-driven, and always aligned with your goals.
          </p>
        </header>

        <div className="founders__grid">
          {founders.map((founder) => (
            <div key={founder.name} className="founders__card card">
              <div className="founders__top">
                <div className="founders__avatar" aria-hidden="true">
                  {founder.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div className="founders__meta">
                  <h3 className="founders__name">{founder.name}</h3>
                  <span className="founders__role">{founder.role}</span>
                </div>
              </div>
              <p className="founders__bio">{founder.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

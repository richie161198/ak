import { whyChooseItems, comparison } from "../data/content";
import "./KnowSection.css";

export default function KnowSection() {
  return (
    <section className="know full-section section-band" id="about">
      <div className="container">
        <header className="section-header">
          <span className="eyebrow">Expert guidance</span>
          <h2 className="section-title know__title">
            Choosing investments is easy —
            <br />
            choosing the right ones isn&apos;t
          </h2>
        </header>

        <div className="know__grid">
          <div className="know__list">
            {whyChooseItems.map((item, index) => (
              <details
                key={item.title}
                className="know__item card"
                open={index === 0}
              >
                <summary className="know__question">
                  <span className="know__num">0{index + 1}</span>
                  <span className="know__q-title">{item.title}</span>
                  <i className="fa-solid fa-chevron-down know__chevron" aria-hidden="true" />
                </summary>
                <p className="know__answer">{item.description}</p>
              </details>
            ))}
          </div>

          <div className="know__comparison card">
            <div className="know__compare-side">
              <div className="know__compare-header">
                <span className="know__compare-badge know__compare-badge--dim">Traditional</span>
                <h3>{comparison.left.title}</h3>
              </div>
              <ul>
                {comparison.left.points.map((point) => (
                  <li key={point}>
                    <span className="know__check know__check--no" aria-hidden="true">✗</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="know__vs">
              <span>VS</span>
            </div>

            <div className="know__compare-side know__compare-side--highlight">
              <div className="know__compare-header">
                <span className="know__compare-badge know__compare-badge--yes">Aktineu</span>
                <h3>{comparison.right.title}</h3>
              </div>
              <ul>
                {comparison.right.points.map((point) => (
                  <li key={point}>
                    <span className="know__check know__check--yes" aria-hidden="true">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

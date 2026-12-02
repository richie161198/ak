import { processCards } from "../data/content";
import "./ProcessSection.css";

export default function ProcessSection() {
  return (
    <section className="process full-section" id="goals">
      <div className="process__bg" aria-hidden="true" />
      <div className="container">
        <header className="section-header">
          <span className="eyebrow">How we work</span>
          <h2 className="section-title">Your goals, guided by expert planning</h2>
          <p>
            Your investments should support the goals that matter most — with a
            process built on research, profiling, and ongoing review.
          </p>
        </header>

        <div className="process-timeline">
          {processCards.map((card) => (
            <div key={card.id} className={`process-node process-node--${card.tone}`}>
              <div className="process-node__step" aria-hidden="true">
                {String(card.step).padStart(2, "0")}
              </div>
              <div className="process-node__card card">
                <span className="process-node__icon" aria-hidden="true">
                  <i className={`fa-solid ${card.icon}`} />
                </span>
                <h3 className="process-node__title">{card.title}</h3>
                <p className="process-node__text">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import mapImage from "../assets/img/map/map.png";
import "./MapOne.css";

export function MapOne() {
  return (
    <section className="map-section full-section section-band" id="global">
      <div className="container">
        <div className="map-section__panel card">
          <header className="map-section__header section-header">
            <span className="eyebrow">Global reach</span>
            <h2 className="section-title">Trusted across markets</h2>
          </header>

          <div className="map-section__content">
            <div className="map-section__copy">
              <p className="map-section__count" aria-label="100 plus clients">
                100+
              </p>
              <p className="map-section__text">
                Trusted by clients across India and globally, Aktineu delivers
                research-driven, goal-aligned investment strategies built around
                each investor's financial objectives. With over ₹75 crore in
                assets under management, we bring structure, diversification and
                disciplined thinking to every portfolio — helping clients build
                lasting wealth through every market cycle.
              </p>
            </div>

            <div className="map-section__visual">
              <img src={mapImage} alt="Global client map" />
              <span className="map-dot map-dot--india" />
              <span className="map-dot map-dot--us" />
              <span className="map-dot map-dot--europe" />
              <span className="map-dot map-dot--australia" />
              <span className="map-dot map-dot--middle-east" />
              <span className="map-dot map-dot--singapore" />
              <span className="map-dot map-dot--malaysia" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MapOne;

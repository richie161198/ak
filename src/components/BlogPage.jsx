import "./BlogPage.css";

export default function BlogPage() {
  return (
    <main className="blog-page">
      <section className="blog-hero">
        <div className="container blog-hero__inner">
          <span className="eyebrow">Insights &amp; perspectives</span>
          <h1 className="blog-hero__title">The Aktineu Blog</h1>
          <p className="blog-hero__lead">
            Research-driven perspectives on investing, wealth creation, market
            cycles and financial planning — written to help you make more
            informed decisions.
          </p>
        </div>
        <div className="blog-hero__bg" aria-hidden="true" />
      </section>

      <section className="blog-coming-soon section-band--white">
        <div className="container blog-coming-soon__inner">
          <div className="blog-coming-soon__card">
            <div className="blog-coming-soon__icon" aria-hidden="true">
              <i className="fa-regular fa-newspaper" />
            </div>
            <h2 className="blog-coming-soon__heading">Articles coming soon</h2>
            <p className="blog-coming-soon__text">
              We are working on a series of articles covering mutual fund
              selection, portfolio construction, asset allocation and long-term
              wealth creation strategies. Check back soon.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

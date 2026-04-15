import omnitrix from "../assets/omnitrix.jpg";

function About() {
  return (
    <div className="about-page text-light">

      {/* 🔥 HERO WITH BACKGROUND */}
      <div
        className="about-hero d-flex align-items-center justify-content-center text-center"
        style={{
          backgroundImage: `url(${omnitrix})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1 className="about-title">Ben 10 Universe 👽</h1>
          <p className="about-subtitle">
            One watch. Infinite heroes. Unlimited power.
          </p>

          <button className="btn btn-success mt-3">
            Activate Omnitrix ⌚
          </button>
        </div>
      </div>

      {/* 🔥 STORY SECTION */}
      <div className="container py-5">

        <div className="row align-items-center">

          {/* IMAGE */}
          <div className="col-md-6 text-center">
            <img src={omnitrix} alt="Omnitrix" className="about-img-glow" />
          </div>

          {/* TEXT */}
          <div className="col-md-6">
            <h3 className="text-success">Who is Ben Tennyson?</h3>
            <p>
              Ben Tennyson is an ordinary boy who becomes Earth's greatest hero
              after discovering the Omnitrix — a powerful alien device that lets
              him transform into incredible alien forms.
            </p>

            <h3 className="text-success mt-4">The Omnitrix ⌚</h3>
            <p>
              This advanced alien watch contains DNA from multiple species across
              the universe, giving Ben the power to adapt and fight any enemy.
            </p>

            <h3 className="text-success mt-4">The Journey 🚀</h3>
            <p>
              With Gwen and Grandpa Max, Ben travels across cities, planets, and
              dimensions to protect the world from dangerous threats.
            </p>

          </div>

        </div>

      </div>

      {/* 🔥 POWER CARDS */}
      <div className="container text-center py-5">
        <h2 className="text-success mb-4">Why Ben 10 is Legendary ⚡</h2>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="about-card glass">
              <h4>👽 15+ Aliens</h4>
              <p>Switch between powerful alien forms instantly</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="about-card glass">
              <h4>⚡ Unique Powers</h4>
              <p>Each alien has special abilities and strengths</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="about-card glass">
              <h4>🌍 Save the World</h4>
              <p>Fight villains and protect Earth from danger</p>
            </div>
          </div>

        </div>
      </div>

      {/* 🔥 QUOTE SECTION */}
      <div className="quote-section text-center py-5">
        <h2>"It's Hero Time!" ⌚</h2>
        <p>— Ben Tennyson</p>
      </div>

    </div>
  );
}

export default About;
import "../styles/Hero.css";
import DashboardPreview from "./DashboardPreview";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <div className="tagline">
          ✨ Connect. Learn. Lead.
        </div>

        <h1 className="hero-title">
          CampusConnect
        </h1>

        <h2 className="hero-subtitle">
          Connect. Learn. Lead.
        </h2>

        <p className="hero-description">
          The modern student platform for events,
          collaboration and academic resource sharing.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Get Started →
          </button>

          <button className="secondary-btn">
            Explore Features
          </button>

        </div>

        <div className="trusted-users">
          Trusted by 10,000+ students
          from 200+ campuses
        </div>

      </div>

      <div className="hero-right">
        <DashboardPreview />
      </div>

    </section>
  );
}

export default Hero;
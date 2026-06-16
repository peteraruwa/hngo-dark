import EmberCanvas from "./EmberCanvas";
import Ico from "../icons.jsx";
import Reveal from "./Reveal";
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow" />
      <EmberCanvas />
      <svg className="hero-globe" viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="200" cy="200" r="160" />
        <ellipse cx="200" cy="200" rx="160" ry="48" />
        <ellipse cx="200" cy="200" rx="160" ry="96" />
        <ellipse cx="200" cy="200" rx="160" ry="140" />
        <ellipse cx="200" cy="200" rx="48" ry="160" />
        <ellipse cx="200" cy="200" rx="96" ry="160" />
        <ellipse cx="200" cy="200" rx="140" ry="160" />
        <line x1="40" y1="200" x2="360" y2="200" />
        <line x1="200" y1="40" x2="200" y2="360" />
        <line x1="73" y1="88" x2="327" y2="312" strokeOpacity="0.5" />
        <line x1="327" y1="88" x2="73" y2="312" strokeOpacity="0.5" />
      </svg>
      <div className="wrap hero-in">
        <Reveal as="span" className="tag-loc"><i />Global Outreach &middot; To Every Nation</Reveal>
        <Reveal as="p" className="hero-motto">HEALING ALL FOR CHRIST</Reveal>
        <Reveal as="h1" className="hero-title">
          Bringing the <span className="fire">Healing of God</span><br />to the Nations
        </Reveal>
        <Reveal as="p" className="hero-sub">
          A Christ-centered ministry carrying an apostolic mandate for evangelism, revival, healing,
          discipleship, and medical outreach &mdash; restoring lives and transforming nations across the earth.
        </Reveal>
        <Reveal className="hero-cta">
          <a href="#about" className="btn btn-fire">Join the Mission {Ico.arrow}</a>
          <a href="#give" className="btn btn-ghost">Give / Support</a>
          <a href="#media" className="btn btn-ghost">{Ico.play} Watch Sermons</a>
        </Reveal>
        <Reveal as="div" className="scripture-rail">
          &ldquo;For I will restore health unto thee, and I will heal thee of thy wounds.&rdquo;
          <cite>Jeremiah 30:17</cite>
        </Reveal>
      </div>
    </section>
  );
}

export default Hero;

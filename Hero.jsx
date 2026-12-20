import useTyping from "../hooks/useTyping.js";
import { profile } from "../data/portfolioData.js";

// The SITTING photo is shown here (top of the page)
import sittingPhoto from "../assets/hero-sitting.jpg";

// First big section of the website
function Hero() {
  // Text that keeps typing and deleting
  const typedText = useTyping(profile.typedRoles);

  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        {/* Left side: text */}
        <div className="hero-text">
          <h4>HELLO!</h4>
          <h1>
            I Am {profile.name}
          </h1>
          <h3>
            I'm a <span className="typed">{typedText}</span>
            <span className="cursor">|</span>
          </h3>
          <p>{profile.intro}</p>

          <div className="hero-buttons">
            <a href="#portfolio" className="btn">View Work</a>
            <a href="#contact" className="btn">Hire Me</a>
          </div>
        </div>

        {/* Right side: photo */}
        <div className="hero-image">
          <img src={sittingPhoto} alt={profile.name + " sitting on a chair"} />
        </div>
      </div>
    </section>
  );
}

export default Hero;

import { profile, stats } from "../data/portfolioData.js";

// The STANDING photo is shown here (lower part of the page)
import standingPhoto from "../assets/about-standing.jpg";

// About me section: photo on the left, details on the right
function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-inner">
        <div className="about-image">
          <img src={standingPhoto} alt={profile.name + " standing in a mall"} />
        </div>

        <div className="about-text">
          <h2>
            I Am <span className="accent">{profile.aboutTitle}</span>
          </h2>
          <p>{profile.aboutText}</p>

          {/* Personal details in two columns */}
          <ul className="about-details">
            <li><strong>Name:</strong> {profile.name}</li>
            <li><strong>Birthday:</strong> {profile.birthday}</li>
            <li><strong>Degree:</strong> {profile.degree}</li>
            <li><strong>Location:</strong> {profile.location}</li>
            <li><strong>Email:</strong> {profile.email}</li>
            <li><strong>Phone:</strong> {profile.phone}</li>
          </ul>

          {/* Counters */}
          <div className="stats">
            {stats.map((item) => (
              <div key={item.label} className="stat">
                <h3>{item.value}</h3>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <a href="#contact" className="btn">Contact Me</a>
        </div>
      </div>
    </section>
  );
}

export default About;

import SectionTitle from "./SectionTitle.jsx";
import { certificates } from "../data/portfolioData.js";

// Certificates section: one card for every certificate in portfolioData.js
function Certificates() {
  return (
    <section id="certificates" className="section certificates">
      <div className="container">
        <SectionTitle small="My Achievements" title="Certificates" />

        <div className="grid grid-3">
          {certificates.map((cert) => (
            <div key={cert.id} className="card certificate-card">
              <div className="certificate-icon">{cert.icon}</div>
              <h3>{cert.title}</h3>
              <p className="certificate-issuer">{cert.issuer}</p>
              <p className="certificate-date">{cert.date}</p>

              {/* Button is shown only when a link is given in the data file */}
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn certificate-btn"
                >
                  View Certificate
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certificates;

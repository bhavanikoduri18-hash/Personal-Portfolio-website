import SectionTitle from "./SectionTitle.jsx";
import { services } from "../data/portfolioData.js";

// Cards that list the services offered
function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <SectionTitle small="My Services" title="What I Do" />

        <div className="grid grid-3">
          {/* One card is created for every item in the services array */}
          {services.map((service) => (
            <div key={service.title} className="card service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;

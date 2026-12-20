import { useState } from "react";
import SectionTitle from "./SectionTitle.jsx";
import { projects, projectFilters } from "../data/portfolioData.js";

// Project gallery with filter buttons (All / Web / App / Design)
function Portfolio() {
  // Which filter button is selected
  const [selectedFilter, setSelectedFilter] = useState("All");

  // Keep only the projects that match the selected filter
  const visibleProjects =
    selectedFilter === "All"
      ? projects
      : projects.filter((project) => project.category === selectedFilter);

  return (
    <section id="portfolio" className="section portfolio">
      <div className="container">
        <SectionTitle small="My Work" title="Recent Projects" />

        {/* Filter buttons */}
        <div className="filters">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              className={selectedFilter === filter ? "filter-btn active" : "filter-btn"}
              onClick={() => setSelectedFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="grid grid-3">
          {visibleProjects.map((project) => (
            <div key={project.id} className="card project-card">
              {/* Coloured banner instead of an image - replace with <img> if you have screenshots */}
              <div className="project-banner" style={{ background: project.color }}>
                <span>{project.category}</span>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <small>{project.tech}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;

import SectionTitle from "./SectionTitle.jsx";
import { education, experience, skills } from "../data/portfolioData.js";

// Small helper component to show one timeline list (used for education & experience)
function Timeline({ heading, items }) {
  return (
    <div>
      <h3 className="resume-heading">{heading}</h3>
      {items.map((item) => (
        <div key={item.title} className="timeline-item">
          <span className="timeline-year">{item.year}</span>
          <h4>{item.title}</h4>
          <em>{item.place}</em>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

// Resume section: education, experience and skill bars
function Resume() {
  return (
    <section id="resume" className="section resume">
      <div className="container">
        <SectionTitle small="My Resume" title="Education, Experience & Skills" />

        <div className="grid grid-2">
          <Timeline heading="Education" items={education} />
          <Timeline heading="Experience" items={experience} />
        </div>

        <h3 className="resume-heading skills-heading">My Skills</h3>
        <div className="grid grid-2">
          {skills.map((skill) => (
            <div key={skill.name} className="skill">
              <div className="skill-top">
                <span>{skill.name}</span>
                <span>{skill.percent}%</span>
              </div>
              <div className="skill-bar">
                {/* width of the filled part = percent */}
                <div className="skill-fill" style={{ width: skill.percent + "%" }}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Put your resume PDF inside the "public" folder and name it resume.pdf */}
        <div className="center">
          <a href="/resume.pdf" download className="btn">Download CV</a>
        </div>
      </div>
    </section>
  );
}

export default Resume;

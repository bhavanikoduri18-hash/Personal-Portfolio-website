// Small reusable heading used by every section.
// Example: <SectionTitle small="My Services" title="What I Do" />
function SectionTitle({ small, title }) {
  return (
    <div className="section-title">
      <span>{small}</span>
      <h2>{title}</h2>
    </div>
  );
}

export default SectionTitle;

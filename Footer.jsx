import { profile } from "../data/portfolioData.js";

// Bottom strip of the website
function Footer() {
  const year = new Date().getFullYear(); // current year, updates automatically

  return (
    <footer className="footer">
      <p>
        © {year} <strong>{profile.name}</strong>. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;

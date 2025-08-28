import React from "react";

const Footer = () => (
  <footer>
    <div className="social-links">
      <a
        href="https://github.com/SRINIVASRAOAMMANGOD"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
          alt="GitHub"
          className="social-icon"
        />
      </a>

      <a
        href="https://www.linkedin.com/in/srinivasammangod/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
          alt="LinkedIn"
          className="social-icon"
        />
      </a>
    </div>
    <p>&copy; 2025</p>
  </footer>
);

export default Footer;

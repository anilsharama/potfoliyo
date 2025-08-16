import "./Footer.css";

function Footer() {
  const socials = [
    { name: "GitHub", link: "https://github.com/yourname", icon: "bi bi-github" },
    { name: "LinkedIn", link: "https://linkedin.com/in/yourname", icon: "bi bi-linkedin" },
    { name: "Twitter", link: "https://twitter.com/yourname", icon: "bi bi-twitter" },
    { name: "Instagram", link: "https://instagram.com/yourname", icon: "bi bi-instagram" },
  ];

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="footer-section text-white py-4">
      <div className="container text-center">

        {/* Social Icons */}
        <div className="footer-social mb-4">
          {socials.map((social, index) => (
            <a
              key={index}
              href={social.link}
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
              aria-label={social.name}
            >
              <i className={social.icon}></i>
            </a>
          ))}
        </div>

        {/* Footer Navigation */}
        <ul className="footer-nav d-flex flex-wrap justify-content-center mb-3">
          {navLinks.map((nav, index) => (
            <li key={index} className="footer-nav-item">
              <a href={nav.href}>{nav.label}</a>
            </li>
          ))}
        </ul>

        {/* Copyright */}
        <p className="mb-0 small text-muted">
          &copy; {new Date().getFullYear()} <span className="fw-bold">Anil Kumar</span>. All Rights Reserved.
        </p>
      </div>

      {/* Scroll to Top Button */}
      <button
        className="scroll-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </footer>
  );
}

export default Footer;

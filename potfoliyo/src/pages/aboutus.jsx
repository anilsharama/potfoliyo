import "./AboutUs.css";

function AboutUs() {
  return (
    <section id="about" className="about-section py-5">
      <div className="container">
        <div className="row align-items-center">
          
          {/* Left Image */}
          <div className="col-lg-5 mb-4 mb-lg-0 text-center">
            <img
              src="./anna2.jpg"
              alt="About me"
              className="img-fluid rounded shadow-lg about-img"
            />
          </div>

          {/* Right Content */}
          <div className="col-lg-7 text-white">
            <h2 className="fw-bold mb-3">About Me</h2>
            <p className="lead text-light mb-4">
              I’m a passionate <span className="highlight">web developer</span> creating 
              modern, responsive, and user-friendly websites & apps. My mission 
              is to turn ideas into digital realities with clean, maintainable code.
            </p>

            <ul className="about-list mt-4">
              <li><i className="bi bi-code-slash"></i> <strong>Experience:</strong> 3+ Years in Web Development</li>
              <li><i className="bi bi-lightning-charge"></i> <strong>Specialty:</strong> React.js, Node.js, MongoDB</li>
              <li><i className="bi bi-geo-alt"></i> <strong>Location:</strong> Mumbai, India</li>
              <li><i className="bi bi-briefcase"></i> <strong>Available for:</strong> Freelance & Full-time</li>
            </ul>

            <a
              href="/resume.pdf"
              download="My_Resume.pdf"
              className="btn btn-outline-light mt-4 shadow-lg px-4 py-2 rounded-pill"
            >
              <i className="bi bi-download me-2"></i> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;

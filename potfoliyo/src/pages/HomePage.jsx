

import "./HomePage.css";

function HomePage() {
  return (
    <>
      <section id="home" className="home-section d-flex align-items-center">
        <div className="container text-center text-white content">
          <h1 className="display-3 fw-bold animate-title">
            Welcome to My Portfolio
          </h1>
          <p className="lead mb-4 animate-subtitle">
            Crafting <span className="highlight">modern</span> & 
            <span className="highlight"> responsive</span> web experiences with passion 🚀
          </p>
          <a href="#projects" className="btn btn-primary btn-lg shadow animate-btn">
            View My Work
          </a>
        </div>
      </section>
    </>
  );
}

export default HomePage;

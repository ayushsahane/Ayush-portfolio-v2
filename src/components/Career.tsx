import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Masters of Computer Science (6.33/7.00 GPA)</h4>
                <h5>Adelaide University</h5>
              </div>
              <h3>2027</h3>
            </div>
            <p>
              Expected graduation in July 2027. Alongside serving as a Teaching
              Assistant for Software Development Practice Course At Adelaide University.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Teaching Assistant</h4>
                <h5>Adelaide University</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Conducting practical sessions on OOP using C/C++. Mentored students
              on data structures, algorithms, memory management, and debugging.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Engineering in Computer Engineering (8.65/10 GPA)</h4>
                <h5>MGMCET</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Graduated in May 2025. Led Google Developer Groups as President,
              and served as Data Administrator for Computer Society India.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Lead (President)</h4>
                <h5>Google Developer Groups (GDG)</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Selected By Google India and led complete management and strategic planning of Google Developer Groups On Campus activities.
              Managed a team of 25+ members to organize workshops and events.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Administrator</h4>
                <h5>Computer Society India (CSI)</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Managed and maintained the organization's data systems, ensuring
              accuracy, security, and accessibility of critical information.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

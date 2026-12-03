import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const roles = [
  "Software Engineer",
  "Data Analyst",
  "Software Developer",
  "Data Scientist",
  "ML Engineer",
  "Cybersecurity Enthusiast",
  "Teaching Assistant",
  "Tech Enthusiast",
];

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              AYUSH
              <br />
              <span>SAHANE</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>I am a</h3>
            <div className="roles-container">
              <div className="roles-track">
                {roles.map((role, i) => (
                  <div className="role-item" key={i}>
                    {role}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;

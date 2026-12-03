import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:ayush9univ@gmail.com" data-cursor="disable">
                ayush9univ@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+61433459163" data-cursor="disable">
                +61 433 459 163
              </a>
            </p>
            <h4>Location</h4>
            <p>Adelaide, South Australia</p>
            <h4>Education</h4>
            <p>Masters of Computer Science</p>
            <p>Bachelor of Computer Engineering</p>
            <p>Diploma in Information Technology</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/ayushsahane"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/ayush-sahane/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/ayushh_96k?igsh=czh1czl6OGxiZGdv&utm_source=qr"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Ayush Sahane</span>
            </h2>
            <h5>
              <MdCopyright /> {new Date().getFullYear()}
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

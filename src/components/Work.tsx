import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward, MdArrowOutward } from "react-icons/md";
import { FaGithub, FaFileLines, FaChartLine } from "react-icons/fa6";

type Project = {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tools: string[];
  image: string;
  github?: string;
  paper?: string;
  demo?: string;
  badge?: string;
};

const GITHUB_PROFILE = "https://github.com/ayushsahane";

const projects: Project[] = [
  {
    title: "SA Rental Affordability Dashboard",
    category: "Data Analytics · SQL · Dashboarding",
    description:
      "End-to-end analytics on SA Government rental bond data: median weekly rents for 600+ suburbs, cleaned with Python, modelled in SQL and explored in a live dashboard.",
    highlights: [
      "Python pipeline cleaning 23 quarters of messy government spreadsheets",
      "DuckDB star schema with SQL CTEs and window functions",
      "Affordability finder, suburb trends and 12-month forecasts",
    ],
    tools: ["Python", "pandas", "SQL", "DuckDB", "Streamlit", "Plotly"],
    image: "/images/sa_rent_dashboard.png",
    github: "https://github.com/ayushsahane/sa-rental-affordability",
    demo: "https://sa-rental-affordability.streamlit.app/",
    badge: "Live dashboard",
  },
  {
    title: "Brain Tumor Detector v2 (MLOps)",
    category: "Machine Learning · MLOps · Medical Imaging",
    description:
      "My IRJET-published CNN rebuilt as a production-style ML service: leak-free evaluation, tracked experiments, an explainable model API and live cloud deployment.",
    highlights: [
      "Leak-free split via image hashing: 95.4% accuracy, 0.979 ROC AUC",
      "MLflow experiment tracking and model registry, Grad-CAM explanations",
      "Dockerised FastAPI API with CI tests, metrics and drift monitoring",
    ],
    tools: ["Python", "TensorFlow", "MLflow", "FastAPI", "Docker", "OpenCV", "GitHub Actions"],
    image: "/images/brain_tumor_v2.png",
    github: "https://github.com/ayushsahane/Brain-Tumor-Detection-System",
    demo: "https://brain-tumor-detection-system-9q1l.onrender.com",
    paper: "https://www.irjet.net/archives/V12/i3/IRJET-V12I3146.pdf",
    badge: "Live demo · Published IRJET",
  },
  {
    title: "Stock Price Prediction",
    category: "Deep Learning · Time-Series Forecasting",
    description:
      "A stacked LSTM recurrent neural network that forecasts Google stock prices from five years of historical market data.",
    highlights: [
      "Data cleaning, feature scaling and 60-day sliding windows",
      "Stacked LSTM layers with dropout regularisation",
      "Predicted vs. real price evaluation on unseen 2017 data",
    ],
    tools: ["Python", "Keras", "Pandas", "scikit-learn", "Matplotlib"],
    image: "/images/stock_lstm.png",
    github: "https://github.com/ayushsahane/Stock-Prediction",
  },
  {
    title: "Secure Overlay Chat Protocol",
    category: "Cybersecurity · Backend Engineering",
    description:
      "A secure chat platform (v1.3) built around protocol-oriented message handling and a privacy-focused design.",
    highlights: [
      "Django backend for authentication and message flow control",
      "Modular architecture for reliability and maintainability",
      "Iterative protocol versions up to V1.3",
    ],
    tools: ["Python", "Django", "SQLite", "JavaScript", "HTML/CSS", "Git"],
    image: "/images/secure_chat.png",
    // TODO: replace with the repository link once the repo is public
    github: GITHUB_PROFILE,
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    goToSlide(currentIndex === 0 ? projects.length - 1 : currentIndex - 1);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    goToSlide(currentIndex === projects.length - 1 ? 0 : currentIndex + 1);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-header">
          <h2>
            My <span>Work</span>
          </h2>
          <a
            className="work-all-link"
            href={`${GITHUB_PROFILE}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            data-cursor="disable"
          >
            <FaGithub /> All repositories <MdArrowOutward />
          </a>
        </div>

        <div className="carousel-wrapper">
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={project.title}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>{String(index + 1).padStart(2, "0")}</h3>
                      </div>
                      <div className="carousel-details">
                        {project.badge && (
                          <span className="project-badge">{project.badge}</span>
                        )}
                        <h4>{project.title}</h4>
                        <p className="carousel-category">{project.category}</p>
                        <p className="project-description">
                          {project.description}
                        </p>
                        <ul className="project-highlights">
                          {project.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                        <div className="carousel-tools">
                          <span className="tools-label">Tech Stack</span>
                          <div className="project-chips">
                            {project.tools.map((t) => (
                              <span className="project-chip" key={t}>
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="project-actions">
                          {project.demo && (
                            <a
                              className="project-btn"
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer"
                              data-cursor="disable"
                            >
                              <FaChartLine /> Live Demo <MdArrowOutward />
                            </a>
                          )}
                          {project.github && (
                            <a
                              className={
                                project.demo
                                  ? "project-btn project-btn-outline"
                                  : "project-btn"
                              }
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              data-cursor="disable"
                            >
                              <FaGithub /> View Code <MdArrowOutward />
                            </a>
                          )}
                          {project.paper && (
                            <a
                              className="project-btn project-btn-outline"
                              href={project.paper}
                              target="_blank"
                              rel="noreferrer"
                              data-cursor="disable"
                            >
                              <FaFileLines /> Read Paper <MdArrowOutward />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.demo ?? project.github}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-dots">
            {projects.map((p, index) => (
              <button
                key={p.title}
                className={`carousel-dot ${
                  index === currentIndex ? "carousel-dot-active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
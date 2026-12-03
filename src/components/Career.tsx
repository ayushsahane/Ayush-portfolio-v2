import "./styles/Career.css";

type CareerItem = {
  role: string;
  org: string;
  period: string;
  year: string;
  description: string;
  link?: { label: string; url: string };
};

const items: CareerItem[] = [
  {
    role: "Teaching Assistant",
    org: "Adelaide University",
    period: "Feb 2026 – Present",
    year: "2026",
    description:
      "TA for Software Development Practice, Web Technology and Agile Development & UX. Run C/C++ and web practicals, help students debug, mark assignments, and coach teams on sprints, user research and prototypes.",
  },
  {
    role: "Master of Computer Science",
    org: "Adelaide University · GPA 6.33 / 7",
    period: "Jul 2025 – Jul 2027",
    year: "2025",
    description:
      "Deepening expertise in Data Science, AI/ML, Cybersecurity and Cloud at a globally top-80 ranked university.",
  },
  {
    role: "Lead (President)",
    org: "Google Developer Groups, MGMCET",
    period: "Sep 2024 – Jun 2025",
    year: "2024",
    description:
      "Selected by Google India. Led a 26-member team and ran 15+ technical and cultural events with 95% positive participant feedback.",
    link: { label: "GDG MGMCET website", url: "https://gdgmgm.vercel.app/" },
  },
  {
    role: "Artificial Intelligence Intern",
    org: "IBM SkillsBuild · Edunet & AICTE",
    period: "Aug 2023 – Oct 2023",
    year: "2023",
    description:
      "Six-week industry internship covering AI concepts, model workflows and real-world implementation.",
  },
  {
    role: "B.E. in Computer Engineering",
    org: "MGMCET · GPA 8.65 / 10",
    period: "Nov 2022 – May 2025",
    year: "2022",
    description:
      "Final-year class representative. Published brain tumor detection research in IRJET and was selected for SAP India training.",
  },
  {
    role: "Data Administrator",
    org: "Computer Society of India, MGMCET",
    period: "Nov 2022 – Feb 2024",
    year: "2022",
    description:
      "Managed the society's data systems for accuracy, security and accessibility, and handled reporting for events.",
  },
  {
    role: "Diploma in Information Technology",
    org: "Bharati Vidyapeeth (MSBTE) · 86.13%",
    period: "Jun 2020 – Jul 2022",
    year: "2020",
    description:
      "Built strong foundations in programming, databases, networking and operating systems.",
  },
];

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {items.map((item) => (
            <div className="career-info-box" key={item.role + item.period}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{item.role}</h4>
                  <h5>{item.org}</h5>
                  <span className="career-period">{item.period}</span>
                </div>
                <h3>{item.year}</h3>
              </div>
              <p>
                {item.description}
                {item.link && (
                  <a
                    className="career-link"
                    href={item.link.url}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="disable"
                  >
                    {item.link.label} ↗
                  </a>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;

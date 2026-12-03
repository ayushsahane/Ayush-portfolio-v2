import { ReactNode } from "react";
import { SiGooglecloud, SiGoogle, SiSap } from "react-icons/si";
import { MdArrowOutward } from "react-icons/md";
import {
  FaShieldHalved,
  FaFileLines,
  FaAward,
  FaUserTie,
} from "react-icons/fa6";
import "./styles/Certifications.css";

type Cert = { title: string; detail: string; icon: ReactNode; link?: string; cta?: string };

const certifications: Cert[] = [
  {
    title: "GDG-Lead-Certificate-[OFFICIAL]",
    link: "https://drive.google.com/file/d/1nFOjqkM827wTE_JYFt9N1jh6HQEu3e3g/view?usp=sharing",
    detail: "Selected by Google India as Google Developer Group On-Campus Lead",
    icon: <FaShieldHalved />,
  },
  {
    title: "Secure Coding",
    link: "https://www.virtualbadge.io/certificate-validator?credential=66813b7b-a138-4224-b45c-b25ab7e0e364",
    detail: "Secure coding principles & vulnerability-aware development",
    icon: <FaShieldHalved />,
  },
  {
    title: "Google Cloud Computing Foundations",
    link: "https://www.credly.com/badges/0eee798c-0b02-4f44-a492-5cc7ca13e145",
    detail: "Cloud fundamentals and architecture",
    icon: <SiGooglecloud />,
  },
  {
    title: "Data, ML & AI in Google Cloud",
    link: "https://www.skills.google/public_profiles/6aa7b404-2a9e-42bf-9dd5-300353740d9d/badges/5442317",
    detail: "Foundational ML and data workflows on GCP",
    icon: <SiGooglecloud />,
  },
  {
    title: "Networking & Security in Google Cloud",
    link: "https://www.skills.google/public_profiles/6aa7b404-2a9e-42bf-9dd5-300353740d9d/badges/5441738",
    detail: "Core cloud networking and security",
    icon: <SiGooglecloud />,
  },
  {
    title: "Prepare Data for ML APIs on Google Cloud",
    link: "https://www.skills.google/public_profiles/6aa7b404-2a9e-42bf-9dd5-300353740d9d/badges/5401132",
    detail: "Data preparation for ML APIs",
    icon: <SiGooglecloud />,
  },
  {
    title: "Load Balancing on Compute Engine",
    link: "https://www.skills.google/public_profiles/6aa7b404-2a9e-42bf-9dd5-300353740d9d/badges/5363392",
    detail: "Scalable traffic distribution in GCP",
    icon: <SiGooglecloud />,
  },
  {
    title: "Google Cloud Level 3 Gen AI",
    link: "https://www.skills.google/public_profiles/6aa7b404-2a9e-42bf-9dd5-300353740d9d/badges/5328886",
    detail: "Generative AI workflows on the cloud",
    icon: <SiGooglecloud />,
  },
];

const achievements: Cert[] = [
  {
    title: "GDG On-Campus Lead",
    link: "https://drive.google.com/file/d/1qTxZkFaiQA5TSIbuGwjKqdnKO7pUDEdo/view?usp=sharing",
    detail: "Selected by Google India to lead GDG MGMCET",
    icon: <SiGoogle />,
  },
  {
    title: "IRJET Publication",
    link: "https://www.irjet.net/archives/V12/i3/IRJET-V12I3146.pdf",
    cta: "Read paper",
    detail: "Research paper on ML-based brain tumor detection",
    icon: <FaFileLines />,
  },
  {
    title: "Letters of Recommendation",
    link: "https://drive.google.com/file/d/189lEVXcqkKZ9K-_pMtC_86o1ghxSq-tB/view?usp=sharing",
    detail: "From the Project Coordinator and Head of Computer Department",
    icon: <FaAward />,
  },
  {
    title: "Final-Year Class Representative",
    link: "https://drive.google.com/file/d/1wSYowdm1K4MEdQLG0WDYMmBz6I0gf3cw/view?usp=sharing",
    detail: "Computer Engineering Department, MGMCET",
    icon: <FaUserTie />,
  },
  {
    title: "SAP India Training",
    link: "https://drive.google.com/file/d/1pADgk9HHedfld3vf9eX0BMtzsyyA1Xq_/view?usp=sharing",
    detail: "Selected for the SAP India training program",
    icon: <SiSap />,
  },
];

const CardGrid = ({ items }: { items: Cert[] }) => (
  <div className="cert-grid">
    {items.map((c) => {
      const body = (
        <>
          <div className="cert-icon">{c.icon}</div>
          <div className="cert-text">
            <h4>{c.title}</h4>
            <p>{c.detail}</p>
            {c.link && <span className="cert-view">{c.cta ?? "View credential"}</span>}
          </div>
          {c.link && (
            <span className="cert-arrow" aria-hidden="true">
              <MdArrowOutward />
            </span>
          )}
        </>
      );
      return c.link ? (
        <a
          className="cert-card cert-card-link"
          key={c.title}
          href={c.link}
          target="_blank"
          rel="noreferrer"
          data-cursor="disable"
          aria-label={`${c.title}: ${(c.cta ?? "view credential").toLowerCase()} (opens in a new tab)`}
        >
          {body}
        </a>
      ) : (
        <div className="cert-card" key={c.title}>
          {body}
        </div>
      );
    })}
  </div>
);

const Certifications = () => {
  return (
    <section className="cert-section section-container" id="certifications">
      <h2 className="cert-heading">
        Certifications <span>&</span> Achievements
      </h2>

      <p className="cert-hint">Click any card to view the certificate or proof.</p>

      <h3 className="cert-subheading">Achievements</h3>
      <CardGrid items={achievements} />

      <h3 className="cert-subheading">Certifications</h3>
      <CardGrid items={certifications} />
    </section>
  );
};

export default Certifications;

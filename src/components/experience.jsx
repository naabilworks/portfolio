const experiences = [
  {
    year: "2025",
    title: "Portfolio Website",
    role: "Personal Project",
    description:
      "Designed and developed a portfolio website using React, Vite, GSAP and Swiss editorial design principles.",
  },

  {
    year: "2025",
    title: "ShiftMate Café",
    role: "Mobile Application Project",
    description:
      "Built a workforce and shift management application using Flutter and SQLite for academic and operational use.",
  },

  {
    year: "2024",
    title: "Food Ordering System",
    role: "Web Development Project",
    description:
      "Developed a restaurant ordering platform with Laravel, MySQL and responsive frontend implementation.",
  },

  {
    year: "2024",
    title: "Brand Identity Exploration",
    role: "Design Project",
    description:
      "Created visual identities, logo systems, typography studies and branding concepts for various creative projects.",
  },
];

export default function Experience() {
  return (
    <section style={s.section}>

      {/* SIDEBAR */}
      <div style={s.sidebar}>
        <span style={s.sideNum}>04</span>

        <div>
          <p style={s.sideLabel}>Experience</p>
          <p style={s.sideSub}>Projects & Learning Journey</p>
        </div>
      </div>

      {/* CONTENT */}
      <div style={s.content}>

        {/* TITLE */}
        <div style={s.titleWrap}>
          <h2 style={s.title}>
            Building products,
            <br />
            learning through
            <br />
            real projects.
          </h2>
        </div>

        {/* LIST */}
        <div style={s.timeline}>

          {experiences.map((exp, index) => (
            <div key={index} style={s.item}>

              {/* YEAR */}
              <div style={s.yearCol}>
                <span style={s.year}>
                  {exp.year}
                </span>
              </div>

              {/* TITLE */}
              <div style={s.mainCol}>
                <h3 style={s.jobTitle}>
                  {exp.title}
                </h3>

                <p style={s.role}>
                  {exp.role}
                </p>
              </div>

              {/* DESC */}
              <div style={s.descCol}>
                <p style={s.description}>
                  {exp.description}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

const BLACK = "#0A0A0A";
const GRAY = "#8A8A8A";

const s = {
  section: {
    minHeight: "100vh",
    display: "grid",
    gridTemplateColumns: "220px 1fr",
    gap: "3rem",
    padding: "8rem 3rem",
    background: "#FFFFFF",
    borderTop: "1px solid #ECECEC",
  },

  sidebar: {
    position: "sticky",
    top: "3rem",
    height: "fit-content",
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },

  sideNum: {
    fontSize: "0.75rem",
    fontWeight: "700",
    letterSpacing: "0.25em",
    color: "#999",
  },

  sideLabel: {
    margin: 0,
    fontSize: "0.75rem",
    fontWeight: "700",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: BLACK,
  },

  sideSub: {
    margin: "0.4rem 0 0",
    fontSize: "0.75rem",
    color: GRAY,
  },

  content: {
    width: "100%",
  },

  titleWrap: {
    marginBottom: "7rem",
  },

  title: {
    margin: 0,
    fontSize: "clamp(4rem,8vw,8rem)",
    lineHeight: "0.92",
    letterSpacing: "-0.05em",
    fontWeight: "900",
    color: BLACK,
  },

  timeline: {
    display: "flex",
    flexDirection: "column",
  },

  item: {
    display: "grid",
    gridTemplateColumns: "120px 320px 1fr",
    gap: "2rem",
    padding: "3rem 0",
    borderTop: "1px solid #EAEAEA",
  },

  yearCol: {},

  year: {
    fontSize: "0.8rem",
    letterSpacing: "0.18em",
    color: "#999",
    fontWeight: "700",
  },

  mainCol: {},

  jobTitle: {
    margin: 0,
    fontSize: "2rem",
    lineHeight: "1",
    letterSpacing: "-0.04em",
    fontWeight: "900",
    color: BLACK,
  },

  role: {
    marginTop: "0.8rem",
    fontSize: "0.85rem",
    textTransform: "uppercase",
    letterSpacing: "0.16em",
    color: "#999",
  },

  descCol: {},

  description: {
    margin: 0,
    maxWidth: "550px",
    fontSize: "1rem",
    lineHeight: "1.9",
    color: "#444",
    fontWeight: "300",
  },
};
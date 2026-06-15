const capabilities = [
  {
    category: "Design",
    skills: [
      "UI Design",
      "UX Design",
      "Wireframing",
      "Prototyping",
      "Design Systems",
    ],
  },

  {
    category: "Development",
    skills: [
      "Flutter",
      "React",
      "JavaScript",
      "Laravel",
      "REST API",
    ],
  },

  {
    category: "Tools",
    skills: [
      "Figma",
      "VS Code",
      "Git",
      "MySQL",
      "Postman",
    ],
  },
];

const Skills = () => {
  return (
    <section style={s.section}>

      {/* SIDEBAR */}
      <div style={s.sidebar}>
        <span style={s.sideNum}>03</span>

        <div>
          <p style={s.sideLabel}>Capabilities</p>
          <p style={s.sideSub}>What I work with</p>
        </div>
      </div>

      {/* CONTENT */}
      <div style={s.content}>

        <div style={s.titleWrap}>
          <h2 style={s.title}>
            Design,
            <br />
            develop,
            <br />
            deliver.
          </h2>
        </div>

        <div style={s.list}>
          {capabilities.map((item, index) => (
            <div key={index} style={s.row}>

              <div style={s.left}>
                <span style={s.rowNumber}>
                  0{index + 1}
                </span>

                <h3 style={s.category}>
                  {item.category}
                </h3>
              </div>

              <div style={s.right}>
                {item.skills.map((skill, i) => (
                  <span key={i} style={s.skill}>
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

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

  list: {
    display: "flex",
    flexDirection: "column",
  },

  row: {
    display: "grid",
    gridTemplateColumns: "280px 1fr",
    gap: "2rem",
    padding: "3rem 0",
    borderTop: "1px solid #EAEAEA",
  },

  left: {
    display: "flex",
    flexDirection: "column",
    gap: "0.8rem",
  },

  rowNumber: {
    fontSize: "0.75rem",
    letterSpacing: "0.18em",
    color: "#999",
    fontWeight: "700",
  },

  category: {
    margin: 0,
    fontSize: "2rem",
    lineHeight: "1",
    letterSpacing: "-0.04em",
    fontWeight: "900",
    color: BLACK,
  },

  right: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.8rem",
    alignContent: "center",
  },

  skill: {
    padding: "0.75rem 1rem",
    border: "1px solid #E5E5E5",
    fontSize: "0.85rem",
    color: "#444",
    letterSpacing: "0.04em",
  },
};

export default Skills;
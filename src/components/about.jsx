const About = () => {
  return (
    <section style={s.about}>

      {/* LEFT SIDEBAR */}
      <div style={s.sidebar}>
        <span style={s.number}>01</span>

        <div>
          <p style={s.label}>About</p>
          <p style={s.subLabel}>Who I Am</p>
        </div>
      </div>

      {/* CONTENT */}
      <div style={s.content}>

        {/* TITLE */}
        <div style={s.titleWrap}>
          <h2 style={s.title}>
            Designing products
            <br />
            that balance
            <br />
            aesthetics and
            <br />
            functionality.
          </h2>
        </div>

        {/* INFO GRID */}
        <div style={s.infoGrid}>

          <div>
            <p style={s.smallTitle}>Introduction</p>

            <p style={s.text}>
              I'm Naabil Maulana, an Information Systems student,
              UI/UX Designer, Flutter Developer, and Frontend
              Developer based in Bandung, Indonesia.
            </p>
          </div>

          <div>
            <p style={s.smallTitle}>Approach</p>

            <p style={s.text}>
              I focus on creating digital experiences that are
              visually refined, user-centered, and technically
              solid. Every interface should communicate clearly,
              perform smoothly, and leave a memorable impression.
            </p>
          </div>

        </div>

        {/* STATS */}
        <div style={s.stats}>

          <div style={s.stat}>
            <h3 style={s.statNumber}>3+</h3>
            <p style={s.statLabel}>Years Learning Design</p>
          </div>

          <div style={s.stat}>
            <h3 style={s.statNumber}>10+</h3>
            <p style={s.statLabel}>Projects Built</p>
          </div>

          <div style={s.stat}>
            <h3 style={s.statNumber}>UI/UX</h3>
            <p style={s.statLabel}>Design Focus</p>
          </div>

          <div style={s.stat}>
            <h3 style={s.statNumber}>Flutter</h3>
            <p style={s.statLabel}>Mobile Development</p>
          </div>

        </div>

      </div>

    </section>
  );
};

const BLACK = "#0A0A0A";
const GRAY = "#8A8A8A";

const s = {
  about: {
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

  number: {
    fontSize: "0.75rem",
    fontWeight: "700",
    letterSpacing: "0.25em",
    color: "#999",
  },

  label: {
    margin: 0,
    fontSize: "0.75rem",
    fontWeight: "700",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: BLACK,
  },

  subLabel: {
    marginTop: "0.4rem",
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
    fontSize: "clamp(4rem, 8vw, 8rem)",
    lineHeight: "0.92",
    letterSpacing: "-0.05em",
    fontWeight: "900",
    color: BLACK,
  },

  infoGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "5rem",
    marginBottom: "8rem",
    maxWidth: "1100px",
  },

  smallTitle: {
    margin: 0,
    marginBottom: "1.5rem",
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "0.18em",
    color: "#999",
  },

  text: {
    margin: 0,
    fontSize: "1.05rem",
    lineHeight: "2",
    color: "#3D3D3D",
    maxWidth: "480px",
  },

  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(4,1fr)",
    borderTop: "1px solid #EAEAEA",
    paddingTop: "3rem",
    gap: "2rem",
  },

  stat: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },

  statNumber: {
    margin: 0,
    fontSize: "2.5rem",
    fontWeight: "900",
    color: BLACK,
    letterSpacing: "-0.04em",
  },

  statLabel: {
    margin: 0,
    fontSize: "0.85rem",
    color: GRAY,
  },
};

export default About;
const contacts = [
  {
    label: "Email",
    value: "naabilmaulana@gmail.com",
    link: "mailto:naabilmaulana@gmail.com",
  },

  {
    label: "GitHub",
    value: "github.com/resourcevisual",
    link: "https://github.com/resourcevisual",
  },

  {
    label: "LinkedIn",
    value: "linkedin.com/in/naabilmaulana",
    link: "https://linkedin.com",
  },
];

export default function Contact() {
  return (
    <section style={s.section}>

      {/* SIDEBAR */}
      <div style={s.sidebar}>
        <span style={s.sideNum}>05</span>

        <div>
          <p style={s.sideLabel}>Contact</p>
          <p style={s.sideSub}>Let's connect</p>
        </div>
      </div>

      {/* CONTENT */}
      <div style={s.content}>

        {/* HERO TEXT */}
        <div style={s.heroWrap}>
          <h2 style={s.title}>
            Let's build
            <br />
            something
            <br />
            meaningful
            <br />
            together.
          </h2>

          <p style={s.lead}>
            Currently available for freelance projects,
            internships, collaborations and creative opportunities.
          </p>
        </div>

        {/* CONTACT LIST */}
        <div style={s.contactList}>

          {contacts.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              style={s.contactRow}
            >

              <span style={s.contactLabel}>
                {item.label}
              </span>

              <span style={s.contactValue}>
                {item.value}
              </span>

              <span style={s.arrow}>
                ↗
              </span>

            </a>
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

  heroWrap: {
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

  lead: {
    marginTop: "2rem",
    maxWidth: "600px",
    fontSize: "1rem",
    lineHeight: "2",
    color: "#444",
    fontWeight: "300",
  },

  contactList: {
    display: "flex",
    flexDirection: "column",
  },

  contactRow: {
    display: "grid",
    gridTemplateColumns: "180px 1fr auto",
    alignItems: "center",
    gap: "2rem",
    padding: "2.5rem 0",
    borderTop: "1px solid #EAEAEA",
    textDecoration: "none",
    color: BLACK,
    transition: "all .2s ease",
  },

  contactLabel: {
    fontSize: "0.8rem",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#999",
    fontWeight: "700",
  },

  contactValue: {
    fontSize: "clamp(1.5rem,3vw,2.2rem)",
    fontWeight: "900",
    letterSpacing: "-0.03em",
    color: BLACK,
  },

  arrow: {
    fontSize: "1.4rem",
    color: BLACK,
  },
};
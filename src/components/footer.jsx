export default function Footer() {
  return (
    <footer style={s.footer}>

      <div style={s.line} />

      <div style={s.content}>

        {/* NAME */}
        <div>
          <h3 style={s.name}>
            Naabil Maulana
          </h3>
        </div>

        {/* ROLE */}
        <div>
          <p style={s.label}>
            Creative Developer &
            <br />
            UI/UX Designer
          </p>
        </div>

        {/* LOCATION */}
        <div>
          <p style={s.title}>
            Location
          </p>

          <p style={s.text}>
            Bandung,
            <br />
            Indonesia
          </p>
        </div>

        {/* COPYRIGHT */}
        <div style={s.right}>
          <p style={s.title}>
            Portfolio
          </p>

          <p style={s.text}>
            © 2025
            <br />
            All Rights Reserved
          </p>
        </div>

      </div>

    </footer>
  );
}

const BLACK = "#0A0A0A";

const s = {
  footer: {
    background: BLACK,
    padding: "3rem",
  },

  line: {
    width: "100%",
    height: "1px",
    background: "rgba(255,255,255,0.08)",
    marginBottom: "3rem",
  },

  content: {
    display: "grid",
    gridTemplateColumns: "2fr 2fr 1fr 1fr",
    gap: "2rem",
    alignItems: "start",
  },

  name: {
    margin: 0,
    color: "#FFFFFF",
    fontSize: "1.5rem",
    fontWeight: "800",
    letterSpacing: "-0.03em",
  },

  label: {
    margin: 0,
    color: "#D0D0D0",
    fontSize: "0.95rem",
    lineHeight: "1.8",
    fontWeight: "400",
  },

  title: {
    margin: 0,
    color: "#6B6B6B",
    fontSize: "0.7rem",
    textTransform: "uppercase",
    letterSpacing: "0.18em",
    fontWeight: "700",
  },

  text: {
    marginTop: "0.8rem",
    color: "#B8B8B8",
    fontSize: "0.85rem",
    lineHeight: "1.8",
  },

  right: {
    textAlign: "right",
  },
};
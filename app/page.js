export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e7eff6 0%, #6a7189 100%);",
        padding: "40px 0",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <h1
          style={{
            fontSize: "2.8rem",
            fontWeight: 700,
            marginBottom: 16,
            color: "#312e81",
            letterSpacing: 1,
          }}
        >
          Free Online Calculators for India
        </h1>
        <p style={{ fontSize: "1.2rem", color: "#6366f1", marginBottom: 40 }}>
          Fast, accurate, and easy-to-use calculators for your financial
          planning.
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 32,
            justifyContent: "center",
          }}
        >
          <CalculatorCard
            title="Salary Calculator"
            href="/salary-calculator"
            color="#f59e42"
            icon="💼"
            desc="CTC to in-hand salary, deductions, and more."
          />
          <CalculatorCard
            title="GST Calculator"
            href="/gst-calculator"
            color="#34d399"
            icon="🧾"
            desc="Calculate GST inclusive/exclusive amounts."
          />
          <CalculatorCard
            title="EMI Calculator"
            href="/emi-calculator"
            color="#60a5fa"
            icon="🏦"
            desc="Loan EMI, interest, and total payable."
          />
          <CalculatorCard
            title="SIP Calculator"
            href="/sip-calculator"
            color="#a78bfa"
            icon="📈"
            desc="Mutual fund SIP & lumpsum returns."
          />
          <CalculatorCard
            title="Freelance Income Calculator"
            href="/freelance-income-calculator"
            color="#f472b6"
            icon="🧑‍💻"
            desc="Estimate monthly freelance earnings."
          />
        </div>
      </div>
    </div>
  );
}

function CalculatorCard({ title, href, color, icon, desc }) {
  return (
    <a
      href={href}
      style={{
        textDecoration: "none",
        background: "#fff",
        borderRadius: 18,
        boxShadow: "0 4px 24px rgba(49,46,129,0.08)",
        padding: "32px 28px",
        minWidth: 220,
        maxWidth: 260,
        flex: "1 1 220px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transition: "transform 0.2s, box-shadow 0.2s",
        border: `2px solid ${color}`,
        color: "#312e81",
        position: "relative",
      }}
    >
      <div style={{ fontSize: 38, marginBottom: 12 }}>{icon}</div>
      <div style={{ fontWeight: 600, fontSize: "1.15rem", marginBottom: 8 }}>
        {title}
      </div>
      <div
        style={{
          fontSize: "0.98rem",
          color: "#6366f1",
          marginBottom: 18,
          textAlign: "center",
        }}
      >
        {desc}
      </div>
      <span
        style={{
          position: "absolute",
          top: 18,
          right: 18,
          width: 16,
          height: 16,
          borderRadius: "50%",
          background: color,
          opacity: 0.18,
        }}
      />
    </a>
  );
}

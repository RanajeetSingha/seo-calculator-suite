"use client";
import { useState } from "react";
import "./sip.css";
import BackButton from "../BackButton";

export default function SIPCalculator() {
  const handleReset = () => {
    setMonthly(0);
    setRate(0);
    setYears(0);
  };
  const [mode, setMode] = useState("sip");
  const [monthly, setMonthly] = useState(0);
  const [rate, setRate] = useState(0);
  const [years, setYears] = useState(0);

  const months = years * 12;
  const monthlyRate = rate / 12 / 100;

  let invested = 0;
  let totalValue = 0;

  if (mode === "sip") {
    invested = monthly * months;
    totalValue =
      monthly *
      ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
      (1 + monthlyRate);
  } else {
    invested = monthly;
    totalValue = invested * Math.pow(1 + rate / 100, years);
  }

  const returns = totalValue - invested;

  return (
    <>
      <BackButton />
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #e7eff6 0%, #6a7189 100%)",
          padding: "40px 0",
        }}
      >
        <div
          style={{
            maxWidth: 700,
            margin: "0 auto",
            textAlign: "center",
            background: "#fff",
            borderRadius: 18,
            boxShadow: "0 4px 24px rgba(49,46,129,0.08)",
            padding: "32px 28px",
          }}
        >
          <h1
            style={{
              fontSize: "2.2rem",
              fontWeight: 700,
              marginBottom: 16,
              color: "#f59e42",
              letterSpacing: 1,
            }}
          >
            📈 SIP Calculator
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#6366f1", marginBottom: 32 }}>
            Calculate SIP or Lumpsum returns, investment, and more.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 24,
              marginBottom: 32,
            }}
          >
            <Row
              label={mode === "sip" ? "Monthly investment" : "Total investment"}
              value={monthly}
              onChange={setMonthly}
              prefix="₹"
            />
            <Row
              label="Expected return rate (p.a)"
              value={rate}
              onChange={setRate}
              prefix="%"
            />
            <Row
              label="Time period (years)"
              value={years}
              onChange={setYears}
              prefix="Yr"
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 16,
              marginBottom: 32,
            }}
          >
            <button
              style={{
                background: mode === "sip" ? "#f59e42" : "#f8fafc",
                color: mode === "sip" ? "#fff" : "#312e81",
                border: "none",
                borderRadius: 10,
                padding: "10px 24px",
                fontWeight: 700,
                fontSize: "1rem",
                boxShadow:
                  mode === "sip" ? "0 2px 8px rgba(245,158,66,0.08)" : "none",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
              onClick={() => setMode("sip")}
            >
              SIP
            </button>
            <button
              style={{
                background: mode === "lumpsum" ? "#f59e42" : "#f8fafc",
                color: mode === "lumpsum" ? "#fff" : "#312e81",
                border: "none",
                borderRadius: 10,
                padding: "10px 24px",
                fontWeight: 700,
                fontSize: "1rem",
                boxShadow:
                  mode === "lumpsum"
                    ? "0 2px 8px rgba(245,158,66,0.08)"
                    : "none",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
              onClick={() => setMode("lumpsum")}
            >
              Lumpsum
            </button>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              alignItems: "center",
            }}
          >
            <Result label="Invested amount" value={invested} />
            <Result label="Est. returns" value={returns} />
            <Result label="Total value" value={totalValue} highlight />
            <button
              style={{
                marginTop: 32,
                background: "#f59e42",
                color: "#fff",
                border: "none",
                borderRadius: 10,
                padding: "12px 32px",
                fontWeight: 700,
                fontSize: "1.1rem",
                boxShadow: "0 2px 8px rgba(245,158,66,0.08)",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "#d97706")
              }
              onMouseOut={(e) => (e.currentTarget.style.background = "#f59e42")}
              onClick={handleReset}
            >
              Calculate Again
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function Row({ label, value, onChange, prefix }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 6,
      }}
    >
      <span style={{ fontWeight: 500, color: "#312e81", fontSize: "1rem" }}>
        {label}
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ color: "#6366f1", fontWeight: 600 }}>{prefix}</span>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(+e.target.value)}
          style={{
            padding: "6px 12px",
            borderRadius: 8,
            border: "1px solid #e0e7ff",
            fontSize: "1rem",
            width: 120,
          }}
        />
      </div>
    </div>
  );
}

function Result({ label, value, highlight }) {
  const displayValue = isNaN(value) || !isFinite(value) ? 0 : value;
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        background: highlight ? "#f59e42" : "#f8fafc",
        color: highlight ? "#fff" : "#312e81",
        borderRadius: 10,
        padding: "10px 18px",
        fontWeight: highlight ? 700 : 500,
        fontSize: highlight ? "1.15rem" : "1rem",
        boxShadow: highlight ? "0 2px 8px rgba(245,158,66,0.08)" : "none",
      }}
    >
      <span>{label}</span>
      <strong>₹{displayValue.toLocaleString("en-IN")}</strong>
    </div>
  );
}

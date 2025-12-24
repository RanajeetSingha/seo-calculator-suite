"use client";
import { useState } from "react";
import "./gst.css";
import BackButton from "../BackButton";

export default function GstCalculator() {
  const handleReset = () => {
    setAmount(0);
    setGstRate(0);
    setType("exclusive");
  };
  const [amount, setAmount] = useState("");
  const [gstRate, setGstRate] = useState(0);
  const [type, setType] = useState("exclusive");

  let actualAmount = 0;
  let gstAmount = 0;
  let totalAmount = 0;

  if (amount) {
    if (type === "exclusive") {
      gstAmount = (amount * gstRate) / 100;
      totalAmount = Number(amount) + gstAmount;
      actualAmount = amount;
    } else {
      actualAmount = (amount * 100) / (100 + Number(gstRate));
      gstAmount = amount - actualAmount;
      totalAmount = amount;
    }
  }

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
            🧾 GST Calculator
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#6366f1", marginBottom: 32 }}>
            Calculate GST inclusive/exclusive amounts.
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
              label="Amount"
              value={amount}
              onChange={setAmount}
              prefix="₹"
            />
            <Row
              label="GST %"
              value={gstRate}
              onChange={setGstRate}
              prefix="%"
              selectOptions={[0, 3, 5, 12, 18, 28]}
            />
            <Row
              label="Tax Type"
              value={type}
              onChange={setType}
              selectOptions={["exclusive", "inclusive"]}
            />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              alignItems: "center",
            }}
          >
            <Result label="Actual Amount" value={actualAmount} />
            <Result label="GST Amount" value={gstAmount} />
            <Result label="Total Amount" value={totalAmount} highlight />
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

function Row({ label, value, onChange, prefix, selectOptions }) {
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
        {selectOptions ? (
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{
              padding: "6px 12px",
              borderRadius: 8,
              border: "1px solid #e0e7ff",
              fontSize: "1rem",
              width: 120,
            }}
          >
            {selectOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : (
          <>
            <span style={{ color: "#6366f1", fontWeight: 600 }}>{prefix}</span>
            <input
              type="number"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              style={{
                padding: "6px 12px",
                borderRadius: 8,
                border: "1px solid #e0e7ff",
                fontSize: "1rem",
                width: 120,
              }}
            />
          </>
        )}
      </div>
    </div>
  );
}

function Result({ label, value, highlight }) {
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
        boxShadow: highlight ? "0 2px 8px rgba(52,211,153,0.08)" : "none",
      }}
    >
      <span>{label}</span>
      <strong>₹{Number(value).toLocaleString("en-IN")}</strong>
    </div>
  );
}

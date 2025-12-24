"use client";
import { useState } from "react";
import "./emi.css";
import BackButton from "../BackButton";

export default function EmiCalculator() {
  const [loan, setLoan] = useState(10000);
  const [rate, setRate] = useState(2.5);
  const [years, setYears] = useState(1);

  const monthlyRate = rate / 12 / 100;
  const months = years * 12;

  const emi =
    loan *
    monthlyRate *
    (Math.pow(1 + monthlyRate, months) /
      (Math.pow(1 + monthlyRate, months) - 1));
  const totalAmount = emi * months;
  const totalInterest = totalAmount - loan;

  const interestPercent = (totalInterest / totalAmount) * 100;
  const principalPercent = 100 - interestPercent;

  const handleReset = () => {
    setLoan(10000);
    setRate(2.5);
    setYears(1);
  };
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
            🏦 EMI Calculator
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#6366f1", marginBottom: 32 }}>
            Loan EMI, interest, and total payable.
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
              label="Loan Amount"
              value={loan}
              onChange={setLoan}
              prefix="₹"
              min={10000}
              max={5000000}
              step={50000}
              type="range"
            />
            <Row
              label="Interest Rate (p.a)"
              value={rate}
              onChange={setRate}
              prefix="%"
              min={2.5}
              max={25}
              step={0.5}
              type="range"
            />
            <Row
              label="Tenure (Years)"
              value={years}
              onChange={setYears}
              prefix="Yr"
              min={1}
              max={30}
              step={1}
              type="range"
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
            <Result label="Monthly EMI" value={emi} />
            <Result label="Principal Amount" value={loan} />
            <Result label="Total Interest" value={totalInterest} />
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

function Row({ label, value, onChange, prefix, min, max, step, type }) {
  const isMinInvalid = value < min;
  const isMaxInvalid = value > max;
  const isInvalid = isMinInvalid || isMaxInvalid;
  let tooltipMsg = "";
  if (isMinInvalid) tooltipMsg = `Minimum value allowed is ${min}`;
  if (isMaxInvalid) tooltipMsg = `Maximum value allowed is ${max}`;
  const [showTooltip, setShowTooltip] = useState(false);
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
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          position: "relative",
        }}
      >
        <span style={{ color: "#6366f1", fontWeight: 600 }}>{prefix}</span>
        <input
          type="range"
          value={value < min ? min : value > max ? max : value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(+e.target.value)}
          style={{ width: 120 }}
        />
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            let val = +e.target.value;
            onChange(val);
          }}
          style={{
            padding: "6px 12px",
            borderRadius: 8,
            border: isInvalid ? "2px solid #ef4444" : "1px solid #e0e7ff",
            fontSize: "1rem",
            width: 140,
            outline: isInvalid ? "2px solid #ef4444" : undefined,
          }}
        />
        {isInvalid && (
          <span
            style={{
              marginLeft: 4,
              color: "#ef4444",
              cursor: "pointer",
              fontSize: "1.15em",
              position: "relative",
              display: "inline-block",
            }}
            tabIndex={0}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            onFocus={() => setShowTooltip(true)}
            onBlur={() => setShowTooltip(false)}
          >
            <span
              style={{
                borderRadius: "50%",
                border: "1.5px solid #ef4444",
                padding: "0 5px",
                fontWeight: 700,
                background: "#fff0f0",
                display: "inline-block",
              }}
              title={tooltipMsg}
            >
              i
            </span>
            {showTooltip && (
              <div
                style={{
                  display: "block",
                  position: "absolute",
                  left: 24,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "#fff",
                  border: "1px solid #ef4444",
                  color: "#ef4444",
                  borderRadius: 6,
                  padding: "4px 10px 4px 6px",
                  fontSize: "0.95rem",
                  boxShadow: "0 2px 8px rgba(239,68,68,0.08)",
                  zIndex: 10,
                  whiteSpace: "nowrap",
                  minWidth: 120,
                }}
              >
                <span
                  style={{ marginRight: 6, fontSize: "1.1em" }}
                  title="Info"
                >
                  ℹ️
                </span>
                {tooltipMsg}
              </div>
            )}
          </span>
        )}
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
        boxShadow: highlight ? "0 2px 8px rgba(96,165,250,0.08)" : "none",
      }}
    >
      <span>{label}</span>
      <strong>₹{Number(displayValue).toLocaleString("en-IN")}</strong>
    </div>
  );
}

"use client";
import { useState } from "react";
import "./freelance.css";
import BackButton from "../BackButton";

export default function FreelanceIncomeCalculator() {
  const [rate, setRate] = useState(0);
  const [holidays, setHolidays] = useState(0);
  const [daysPerWeek, setDaysPerWeek] = useState(0);
  const [hoursPerDay, setHoursPerDay] = useState(0);
  const [billableHours, setBillableHours] = useState(0);

  const handleReset = () => {
    setRate(0);
    setHolidays(0);
    setDaysPerWeek(0);
    setHoursPerDay(0);
    setBillableHours(0);
  };

  const workingWeeks = 52 - holidays / 5;
  const monthlyIncome =
    rate * billableHours * daysPerWeek * (workingWeeks / 12);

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
            position: "relative",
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
            💼 Freelance Income Calculator
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#6366f1", marginBottom: 32 }}>
            Calculate your monthly freelance income based on your work pattern.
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
              label="Hourly Rate"
              value={rate}
              onChange={setRate}
              prefix="₹"
            />
            <Row
              label="Holidays / Year"
              value={holidays}
              onChange={setHolidays}
              prefix="days"
            />
            <Row
              label="Workdays / Week"
              value={daysPerWeek}
              onChange={setDaysPerWeek}
              prefix="days"
            />
            <Row
              label="Hours / Day"
              value={hoursPerDay}
              onChange={setHoursPerDay}
              prefix="hrs"
            />
          </div>
          <div style={{ marginBottom: 32 }}>
            <label
              style={{
                fontWeight: 500,
                color: "#312e81",
                fontSize: "1rem",
                marginBottom: 8,
                display: "block",
              }}
            >
              Billable Time / Day
            </label>
            <input
              type="range"
              min="0"
              max={hoursPerDay}
              step="0.5"
              value={billableHours}
              onChange={(e) => setBillableHours(+e.target.value)}
              style={{ width: "100%" }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 8,
              }}
            >
              <span>0h</span>
              <span>{billableHours}h</span>
              <span>{hoursPerDay}h</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              alignItems: "center",
            }}
          >
            <Result label="Monthly Income" value={monthlyIncome} highlight />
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

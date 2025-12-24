"use client";
import { useState } from "react";
import "./salary.css";
import BackButton from "../BackButton";

export default function SalaryCalculator() {
  const [ctc, setCtc] = useState(0);
  const [bonusPercent, setBonusPercent] = useState(0);
  const [professionalTax, setProfessionalTax] = useState(0);
  const [employerPf, setEmployerPf] = useState(0);
  const [employeePf, setEmployeePf] = useState(0);
  const [deduction1, setDeduction1] = useState(0);
  const [deduction2, setDeduction2] = useState(0);

  const annualBonus = (ctc * bonusPercent) / 100;
  const annualSalaryWithoutBonus = ctc - annualBonus;
  const monthlyGross = annualSalaryWithoutBonus / 12;

  const totalMonthlyDeductions =
    professionalTax + employerPf + employeePf + deduction1 + deduction2;

  const totalAnnualDeductions = totalMonthlyDeductions * 12;

  const takeHomeMonthly = monthlyGross - totalMonthlyDeductions;
  const takeHomeAnnual = takeHomeMonthly * 12;

  const handleReset = () => {
    setCtc(0);
    setBonusPercent(0);
    setProfessionalTax(0);
    setEmployerPf(0);
    setEmployeePf(0);
    setDeduction1(0);
    setDeduction2(0);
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
            💼 Salary Calculator
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#6366f1", marginBottom: 32 }}>
            CTC to in-hand salary, deductions, and more.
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
              label="Cost to Company (CTC)"
              value={ctc}
              onChange={setCtc}
              prefix="₹"
            />
            <Row
              label="Bonus Included in CTC (%)"
              value={bonusPercent}
              onChange={setBonusPercent}
              prefix="%"
            />
            <Row
              label="Monthly Professional Tax"
              value={professionalTax}
              onChange={setProfessionalTax}
              prefix="₹"
            />
            <Row
              label="Monthly Employer PF"
              value={employerPf}
              onChange={setEmployerPf}
              prefix="₹"
            />
            <Row
              label="Monthly Employee PF"
              value={employeePf}
              onChange={setEmployeePf}
              prefix="₹"
            />
            <Row
              label="Monthly Additional Deduction"
              value={deduction1}
              onChange={setDeduction1}
              prefix="₹"
            />
            <Row
              label="Monthly Additional Deduction"
              value={deduction2}
              onChange={setDeduction2}
              prefix="₹"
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
            <Result
              label="Total Monthly Deductions"
              value={totalMonthlyDeductions}
            />
            <Result
              label="Total Annual Deductions"
              value={totalAnnualDeductions}
            />
            <Result
              label="Take Home Monthly Salary"
              value={takeHomeMonthly}
              highlight
            />
            <Result
              label="Take Home Annual Salary"
              value={takeHomeAnnual}
              highlight
            />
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

/* Reusable row */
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

/* Result row */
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
        boxShadow: highlight ? "0 2px 8px rgba(245,158,66,0.08)" : "none",
      }}
    >
      <span>{label}</span>
      <strong>₹{value.toLocaleString("en-IN")}</strong>
    </div>
  );
}

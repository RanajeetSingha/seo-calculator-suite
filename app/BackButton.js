"use client";
import { useState } from "react";

export default function BackButton() {
  const [hover, setHover] = useState(false);
  return (
    <button
      style={{
        background: hover ? "#d97706" : "#f59e42",
        color: "#fff",
        border: "none",
        borderRadius: 8,
        fontWeight: 600,
        fontSize: "1rem",
        boxShadow: "0 2px 8px rgba(245,158,66,0.08)",
        cursor: "pointer",
        transition: "background 0.2s",
        zIndex: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 13,
        margin: 5,
      }}
      onMouseOver={() => setHover(true)}
      onMouseOut={() => setHover(false)}
      onClick={() => (window.location.href = "/")}
    >
      <span style={{ fontSize: "1.2em", marginRight: 4 }}>&larr;</span> Back
    </button>
  );
}

import React from "react";
import "../styles/Card.css";

export default function StatCard({ title, value, icon }) {
  return (
    <div className="card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ fontSize: 24 }}>{icon}</div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontSize: 16, color: "#666" }}>{title}</div>
        <div style={{ fontSize: 20, fontWeight: "bold" }}>{value}</div>
      </div>
    </div>
  );
}

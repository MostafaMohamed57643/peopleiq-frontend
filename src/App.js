import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    salary: 8000,
    hours: 8,
    experience: 5,
    performance: 7,
    absences: 2,
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const predict = async () => {
    setLoading(true);
    try {
     const response = await fetch("https://peopleiq-production.up.railway.app/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          salary: form.salary,
          hours: form.hours,
          experience: form.experience,
          performance: form.performance,
          absences: form.absences,
        }),
      });
      const data = await response.json();
      setResult({ risk: data.risk, prob: data.probability });
    } catch (err) {
      alert("API Error!");
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.logo}>🧠 PeopleIQ</h1>
        <p style={styles.tagline}>Smart HR Analytics Platform</p>
      </div>

      <div style={styles.cards}>
        {[
          { label: "Total Employees", value: "200", icon: "👥" },
          { label: "Stayed", value: "112", icon: "✅" },
          { label: "Resigned", value: "88", icon: "⚠️" },
        ].map((c) => (
          <div key={c.label} style={styles.card}>
            <div style={styles.cardIcon}>{c.icon}</div>
            <div style={styles.cardValue}>{c.value}</div>
            <div style={styles.cardLabel}>{c.label}</div>
          </div>
        ))}
      </div>

      <div style={styles.box}>
        <h2 style={styles.boxTitle}>🔮 Predict Resignation Risk</h2>
        <div style={styles.grid}>
          {[
            { key: "salary", label: "💰 Salary", min: 3000, max: 20000 },
            { key: "hours", label: "⏰ Work Hours/Day", min: 6, max: 14 },
            { key: "experience", label: "📅 Years of Experience", min: 1, max: 20 },
            { key: "performance", label: "⭐ Performance Score", min: 1, max: 10 },
            { key: "absences", label: "📋 Monthly Absences", min: 0, max: 10 },
          ].map((f) => (
            <div key={f.key} style={styles.field}>
              <label style={styles.label}>
                {f.label}: <strong>{form[f.key]}</strong>
              </label>
              <input
                type="range"
                min={f.min}
                max={f.max}
                value={form[f.key]}
                onChange={(e) =>
                  setForm({ ...form, [f.key]: Number(e.target.value) })
                }
                style={styles.slider}
              />
            </div>
          ))}
        </div>

        <button onClick={predict} style={styles.btn} disabled={loading}>
          {loading ? "Analyzing..." : "🔮 Predict Now"}
        </button>

        {result && (
          <div
            style={{
              ...styles.result,
              background: result.risk === "high" ? "#ff4d4f22" : "#52c41a22",
              border: `2px solid ${result.risk === "high" ? "#ff4d4f" : "#52c41a"}`,
            }}
          >
            <div style={styles.resultIcon}>
              {result.risk === "high" ? "⚠️" : "✅"}
            </div>
            <div style={styles.resultText}>
              {result.risk === "high" ? "High Risk" : "Low Risk"}
            </div>
            <div style={styles.resultProb}>{result.prob}% probability</div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#0f172a",
    color: "#fff",
    fontFamily: "'Segoe UI', sans-serif",
    padding: "20px",
  },
  header: {
    textAlign: "center",
    marginBottom: "40px",
    paddingTop: "20px",
  },
  logo: {
    fontSize: "48px",
    margin: 0,
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  tagline: {
    color: "#94a3b8",
    fontSize: "18px",
    marginTop: "8px",
  },
  cards: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    marginBottom: "40px",
    flexWrap: "wrap",
  },
  card: {
    background: "#1e293b",
    borderRadius: "16px",
    padding: "24px 40px",
    textAlign: "center",
    border: "1px solid #334155",
  },
  cardIcon: { fontSize: "32px", marginBottom: "8px" },
  cardValue: { fontSize: "36px", fontWeight: "bold", color: "#6366f1" },
  cardLabel: { color: "#94a3b8", marginTop: "4px" },
  box: {
    background: "#1e293b",
    borderRadius: "16px",
    padding: "32px",
    maxWidth: "800px",
    margin: "0 auto",
    border: "1px solid #334155",
  },
  boxTitle: {
    fontSize: "24px",
    marginBottom: "24px",
    color: "#e2e8f0",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "24px",
  },
  field: { display: "flex", flexDirection: "column", gap: "8px" },
  label: { color: "#94a3b8", fontSize: "14px" },
  slider: { width: "100%", accentColor: "#6366f1" },
  btn: {
    width: "100%",
    padding: "16px",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontSize: "18px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  result: {
    marginTop: "24px",
    borderRadius: "12px",
    padding: "24px",
    textAlign: "center",
  },
  resultIcon: { fontSize: "48px" },
  resultText: { fontSize: "28px", fontWeight: "bold", margin: "8px 0" },
  resultProb: { fontSize: "18px", color: "#94a3b8" },
};
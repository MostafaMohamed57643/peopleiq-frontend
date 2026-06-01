import { useState, useEffect } from "react";
import { supabase } from "./supabase";

export default function App() {
  const [form, setForm] = useState({
    salary: 8000, hours: 8, experience: 5, performance: 7, absences: 2,
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [newEmp, setNewEmp] = useState({ name: "", salary: "", hours: "", experience: "", performance: "", absences: "" });
  const [page, setPage] = useState("predict");
  const [selectedEmp, setSelectedEmp] = useState(null);

  useEffect(() => { fetchEmployees(); }, []);

  const fetchEmployees = async () => {
    const { data } = await supabase.from("employees").select("*");
    if (data) setEmployees(data);
  };

  const addEmployee = async () => {
    if (!newEmp.name) return alert("Enter employee name!");
    await supabase.from("employees").insert([{
      name: newEmp.name,
      salary: Number(newEmp.salary),
      work_hours: Number(newEmp.hours),
      experience: Number(newEmp.experience),
      performance: Number(newEmp.performance),
      absences: Number(newEmp.absences),
    }]);
    setNewEmp({ name: "", salary: "", hours: "", experience: "", performance: "", absences: "" });
    fetchEmployees();
  };

  const predictEmployee = (emp) => {
    setForm({
      salary: emp.salary,
      hours: emp.work_hours,
      experience: emp.experience,
      performance: emp.performance,
      absences: emp.absences,
    });
    setSelectedEmp(emp.name);
    setResult(null);
    setPage("predict");
  };

  const predict = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://peopleiq-production.up.railway.app/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          salary: form.salary, hours: form.hours, experience: form.experience,
          performance: form.performance, absences: form.absences,
        }),
      });
      const data = await response.json();
      setResult({ risk: data.risk, prob: data.probability });
    } catch (err) { alert("API Error!"); }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.logo}>🧠 PeopleIQ</h1>
        <p style={styles.tagline}>Smart HR Analytics Platform</p>
        <div style={styles.nav}>
          <button onClick={() => setPage("predict")} style={{ ...styles.navBtn, background: page === "predict" ? "#6366f1" : "#1e293b" }}>🔮 Predict</button>
          <button onClick={() => setPage("employees")} style={{ ...styles.navBtn, background: page === "employees" ? "#6366f1" : "#1e293b" }}>👥 Employees</button>
        </div>
      </div>

      {page === "predict" && (
        <div style={styles.box}>
          <h2 style={styles.boxTitle}>🔮 Predict Resignation Risk {selectedEmp && <span style={{color: "#6366f1"}}>— {selectedEmp}</span>}</h2>
          <div style={styles.grid}>
            {[
              { key: "salary", label: "💰 Salary", min: 3000, max: 20000 },
              { key: "hours", label: "⏰ Work Hours/Day", min: 6, max: 14 },
              { key: "experience", label: "📅 Years of Experience", min: 1, max: 20 },
              { key: "performance", label: "⭐ Performance Score", min: 1, max: 10 },
              { key: "absences", label: "📋 Monthly Absences", min: 0, max: 10 },
            ].map((f) => (
              <div key={f.key} style={styles.field}>
                <label style={styles.label}>{f.label}: <strong>{form[f.key]}</strong></label>
                <input type="range" min={f.min} max={f.max} value={form[f.key]}
                  onChange={(e) => setForm({ ...form, [f.key]: Number(e.target.value) })}
                  style={styles.slider} />
              </div>
            ))}
          </div>
          <button onClick={predict} style={styles.btn} disabled={loading}>
            {loading ? "Analyzing..." : "🔮 Predict Now"}
          </button>
          {result && (
            <div style={{ ...styles.result, background: result.risk === "high" ? "#ff4d4f22" : "#52c41a22", border: `2px solid ${result.risk === "high" ? "#ff4d4f" : "#52c41a"}` }}>
              <div style={styles.resultIcon}>{result.risk === "high" ? "⚠️" : "✅"}</div>
              <div style={styles.resultText}>{result.risk === "high" ? "High Risk" : "Low Risk"}</div>
              <div style={styles.resultProb}>{result.prob}% probability</div>
            </div>
          )}
        </div>
      )}

      {page === "employees" && (
        <div style={styles.box}>
          <h2 style={styles.boxTitle}>👥 Employees</h2>
          <div style={styles.empForm}>
            {[
              { key: "name", label: "Name", type: "text" },
              { key: "salary", label: "Salary", type: "number" },
              { key: "hours", label: "Work Hours", type: "number" },
              { key: "experience", label: "Experience", type: "number" },
              { key: "performance", label: "Performance", type: "number" },
              { key: "absences", label: "Absences", type: "number" },
            ].map((f) => (
              <input key={f.key} type={f.type} placeholder={f.label}
                value={newEmp[f.key]}
                onChange={(e) => setNewEmp({ ...newEmp, [f.key]: e.target.value })}
                style={styles.input} />
            ))}
            <button onClick={addEmployee} style={styles.btn}>➕ Add Employee</button>
          </div>
          <table style={styles.table}>
            <thead>
              <tr>
                {["Name", "Salary", "Hours", "Experience", "Performance", "Absences", "Action"].map(h => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td style={styles.td}>{emp.name}</td>
                  <td style={styles.td}>{emp.salary}</td>
                  <td style={styles.td}>{emp.work_hours}</td>
                  <td style={styles.td}>{emp.experience}</td>
                  <td style={styles.td}>{emp.performance}</td>
                  <td style={styles.td}>{emp.absences}</td>
                  <td style={styles.td}>
                    <button onClick={() => predictEmployee(emp)}
                      style={{...styles.btn, padding: "8px 16px", fontSize: "13px", width: "auto"}}>
                      🔮 Predict
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", background: "#0f172a", color: "#fff", fontFamily: "'Segoe UI', sans-serif", padding: "20px" },
  header: { textAlign: "center", marginBottom: "40px", paddingTop: "20px" },
  logo: { fontSize: "48px", margin: 0, background: "linear-gradient(135deg, #6366f1, #8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  tagline: { color: "#94a3b8", fontSize: "18px", marginTop: "8px" },
  nav: { display: "flex", gap: "12px", justifyContent: "center", marginTop: "20px" },
  navBtn: { padding: "10px 24px", border: "none", borderRadius: "8px", color: "#fff", cursor: "pointer", fontSize: "16px" },
  box: { background: "#1e293b", borderRadius: "16px", padding: "32px", maxWidth: "900px", margin: "0 auto", border: "1px solid #334155" },
  boxTitle: { fontSize: "24px", marginBottom: "24px", color: "#e2e8f0" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "24px" },
  field: { display: "flex", flexDirection: "column", gap: "8px" },
  label: { color: "#94a3b8", fontSize: "14px" },
  slider: { width: "100%", accentColor: "#6366f1" },
  btn: { width: "100%", padding: "16px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff", border: "none", borderRadius: "12px", fontSize: "18px", cursor: "pointer", fontWeight: "bold" },
  result: { marginTop: "24px", borderRadius: "12px", padding: "24px", textAlign: "center" },
  resultIcon: { fontSize: "48px" },
  resultText: { fontSize: "28px", fontWeight: "bold", margin: "8px 0" },
  resultProb: { fontSize: "18px", color: "#94a3b8" },
  empForm: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "24px" },
  input: { padding: "12px", background: "#0f172a", border: "1px solid #334155", borderRadius: "8px", color: "#fff", fontSize: "14px" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { padding: "12px", background: "#6366f1", color: "#fff", textAlign: "left" },
  td: { padding: "12px", borderBottom: "1px solid #334155", color: "#94a3b8" },
};
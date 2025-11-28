import { useState, useEffect } from "react";
import { ref, push, onValue } from "firebase/database";
import { db } from "../firebaseConfig";
import Card from "../components/Card";
import StatCard from "../components/StatCard";
import "../styles/App.css";

export default function RepairPage() {
  const [repairs, setRepairs] = useState([]);
  const [description, setDescription] = useState("");
  const [cost, setCost] = useState("");
  const [totalCost, setTotalCost] = useState(0);

  useEffect(() => {
    const repairRef = ref(db, "repairs/");
    onValue(repairRef, (snapshot) => {
      const data = snapshot.val() || {};
      const logs = Object.values(data).reverse();
      setRepairs(logs);
      const total = logs.reduce((acc, log) => acc + parseFloat(log.cost || 0), 0);
      setTotalCost(total);
    });
  }, []);

  const addRepair = () => {
    if (!description || !cost) return;

    push(ref(db, "repairs/"), {
      description,
      cost,
      date: new Date().toLocaleString()
    });

    setDescription("");
    setCost("");
  };

  return (
    <div className="container">
      <h2>🛠️ Repairs</h2>

      <div className="input-group">
        <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input placeholder="Cost" value={cost} onChange={(e) => setCost(e.target.value)} />
        <button onClick={addRepair}>Add Repair</button>
      </div>

      <StatCard title="Total Cost" value={`₱${totalCost}`} icon="💸" />

      <h3>History</h3>
      {repairs.map((rep, index) => (
        <Card key={index}>
          {rep.description} — ₱{rep.cost} ({rep.date})
        </Card>
      ))}
    </div>
  );
}

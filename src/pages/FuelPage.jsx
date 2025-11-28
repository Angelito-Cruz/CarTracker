import { useState, useEffect } from "react";
import { ref, push, onValue } from "firebase/database";
import { db } from "../firebaseConfig";
import Card from "../components/Card";
import StatCard from "../components/StatCard";
import "../styles/App.css";

export default function FuelPage() {
  const [fuelLogs, setFuelLogs] = useState([]);
  const [amount, setAmount] = useState("");
  const [price, setPrice] = useState("");
  const [totalSpent, setTotalSpent] = useState(0);

  useEffect(() => {
    const fuelRef = ref(db, "fuelLogs/");
    onValue(fuelRef, (snapshot) => {
      const data = snapshot.val() || {};
      const logs = Object.values(data).reverse();
      setFuelLogs(logs);
      const total = logs.reduce((acc, log) => acc + parseFloat(log.price || 0), 0);
      setTotalSpent(total);
    });
  }, []);

  const addFuelLog = () => {
    if (!amount || !price) return;

    push(ref(db, "fuelLogs/"), {
      amount,
      price,
      date: new Date().toLocaleString()
    });

    setAmount("");
    setPrice("");
  };

  return (
    <div className="container">
      <h2>⛽ Fuel Logs</h2>

      <div className="input-group">
        <input placeholder="Liters" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <input placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
        <button onClick={addFuelLog}>Add Fuel</button>
      </div>

      <StatCard title="Total Spent" value={`₱${totalSpent}`} icon="💰" />

      <h3>History</h3>
      {fuelLogs.map((log, index) => (
        <Card key={index}>
          {log.amount} L — ₱{log.price} ({log.date})
        </Card>
      ))}
    </div>
  );
}

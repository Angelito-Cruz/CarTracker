import { useState, useEffect } from "react";
import { ref, push, onValue } from "firebase/database";
import { db } from "../firebaseConfig";
import Card from "../components/Card";
import "../styles/App.css";

export default function ReminderPage() {
  const [reminders, setReminders] = useState([]);
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const reminderRef = ref(db, "reminders/");
    onValue(reminderRef, (snapshot) => {
      const data = snapshot.val() || {};
      const logs = Object.values(data).reverse();
      setReminders(logs);
    });
  }, []);

  const addReminder = () => {
    if (!task || !date) return;

    push(ref(db, "reminders/"), { task, date });

    setTask("");
    setDate("");
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="container">
      <h2>📅 Reminders</h2>

      <div className="input-group">
        <input placeholder="Task" value={task} onChange={(e) => setTask(e.target.value)} />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button onClick={addReminder}>Add Reminder</button>
      </div>

      <h3>Upcoming Reminders</h3>
      {reminders.map((rem, index) => (
        <Card
          key={index}
          style={{
            backgroundColor: rem.date <= today ? "#ffe6e6" : "#fafafa"
          }}
        >
          {rem.task} — {rem.date} {rem.date <= today ? "⚠️ Due!" : ""}
        </Card>
      ))}
    </div>
  );
}

import "./App.css";
import { useState } from "react";
import QueueForm from "./components/QueueForm.tsx";
import QueueDisplay from "./components/QueueDisplay.tsx";

export default function App() {
  const [queue, setQueue] = useState([]);
  const addToQueue = (customer: any) => {
    setQueue([...queue, { ...customer, id: Date.now(), status: "waiting" }]);
  };
  const updateStatus = (id: number, status: string) => {
    setQueue(
      queue.map((customer) =>
        customer.id === id ? { ...customer, status } : customer,
      ),
    );
  };
  const removeFromQueue = (id: number) => {
    setQueue(queue.filter((customer) => customer.id !== id));
  };
  return (
    <div className="app">
      <header>
        <h1>Queue Management Application</h1>
        <p>Manage your customers efficiently</p>
      </header>
      <main>
        <QueueForm onAdd={addToQueue} />
        <QueueDisplay
          queue={queue}
          onUpdateStatus={updateStatus}
          onRemove={removeFromQueue}
        />
      </main>
    </div>
  );
}

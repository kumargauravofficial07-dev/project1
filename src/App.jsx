import { useState } from "react";
import ProfileCard from "./components/ProfileCard";
import StatusPanel from "./components/StatusPanel";
import "./App.css";

function App() {
  const [status, setStatus] = useState("Active");

  const updateStatus = () => {
    setStatus(status === "Active" ? "Offline" : "Active");
  };

  return (
    <div className="container">
      <h1 className="title">React Profile Dashboard</h1>

      <ProfileCard
        name="Kumar Gaurav"
        role="B.tech Student"
        email="kumargauravofficial04@gmail.com"
        department="Computer Science Engineering"
        phone="+91 7892143210"
      />

      <StatusPanel status={status} />

      <button onClick={updateStatus}>
        Change Status
      </button>
    </div>
  );
}

export default App;
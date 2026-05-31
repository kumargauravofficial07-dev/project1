function StatusPanel({ status }) {
  return (
    <div className="card">
      <h3>Status</h3>

      <p
        style={{
          color: status === "Active" ? "#00ff88" : "#ff4d4d",
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        {status}
      </p>
    </div>
  );
}

export default StatusPanel;
export default function QueueDisplay({ queue, onUpdateStatus, onRemove }) {
  return (
    <div className="queue-display">
      <h2>Current queue</h2>
      {queue.length === 0 ? (
        <p className="empty-queue">No customer data</p>
      ) : (
        <div className="queue-list">
          {queue.map((customer) => (
            <div className="queue-item" key={customer.id}>
              <div className="customer-info">
                <h3>{customer.name}</h3>
                <p>{customer.service}</p>
                <p className="status">{customer.status}</p>
              </div>
              <div className="actions">
                {customer.status === "waiting" && (
                  <button
                    className="serve-btn"
                    onClick={() => onUpdateStatus(customer.id, "serving")}
                  >
                    Serve
                  </button>
                )}
              </div>
              <div className="actions">
                {customer.status === "serving" && (
                  <button
                    className="complete-btn"
                    onClick={() => onUpdateStatus(customer.id, "completed")}
                  >
                    Complete
                  </button>
                )}
              </div>
              <button onClick={() => onRemove(customer.id)}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

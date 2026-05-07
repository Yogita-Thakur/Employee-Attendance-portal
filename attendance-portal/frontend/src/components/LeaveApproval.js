import React from "react";

export default function LeaveApproval() {
  const requests = [
    { id: 1, employee: "Alice", type: "Sick", status: "Pending" },
    { id: 2, employee: "Bob", type: "Casual", status: "Pending" }
  ];

  const handleAction = (id, action) => alert(`Request ${id} ${action}`);

  return (
    <div>
      <h2>Leave Approval</h2>
      {requests.map(req => (
        <div key={req.id}>
          <p>{req.employee} - {req.type} ({req.status})</p>
          <button onClick={() => handleAction(req.id, "Approved")}>Approve</button>
          <button onClick={() => handleAction(req.id, "Rejected")}>Reject</button>
        </div>
      ))}
    </div>
  );
}

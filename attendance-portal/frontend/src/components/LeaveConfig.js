import React from "react";

export default function LeaveConfig() {
  const leaveTypes = [
    { id: 1, name: "Casual Leave", quota: 12 },
    { id: 2, name: "Sick Leave", quota: 10 }
  ];

  return (
    <div>
      <h2>Leave Configuration</h2>
      <ul>
        {leaveTypes.map(l => (
          <li key={l.id}>{l.name} - {l.quota} days</li>
        ))}
      </ul>
      <button>Add Leave Type</button>
    </div>
  );
}

import React, { useState } from "react";

export default function ApplyLeave() {
  const [form, setForm] = useState({ type: "", start: "", end: "", reason: "" });

  const handleSubmit = () => {
    alert(`Leave applied: ${JSON.stringify(form)}`);
    // TODO: call backend /leave/apply
  };

  return (
    <div>
      <h2>Apply Leave</h2>
      <input placeholder="Leave Type" onChange={e => setForm({ ...form, type: e.target.value })} />
      <input type="date" onChange={e => setForm({ ...form, start: e.target.value })} />
      <input type="date" onChange={e => setForm({ ...form, end: e.target.value })} />
      <textarea placeholder="Reason" onChange={e => setForm({ ...form, reason: e.target.value })}></textarea>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

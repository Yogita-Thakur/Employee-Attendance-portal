import React from "react";

export default function CheckInOut() {
  const handleCheckIn = () => alert("Checked in!");
  const handleCheckOut = () => alert("Checked out!");

  return (
    <div>
      <h2>Check In / Check Out</h2>
      <button onClick={handleCheckIn}>Check In</button>
      <button onClick={handleCheckOut}>Check Out</button>
    </div>
  );
}

import React from "react";

export default function Timesheet() {
  const dummyData = [
    { date: "2026-04-25", checkIn: "09:00", checkOut: "17:00", hours: 8 },
    { date: "2026-04-26", checkIn: "09:15", checkOut: "17:10", hours: 7.9 }
  ];

  return (
    <div>
      <h2>Timesheet</h2>
      <table border="1">
        <thead>
          <tr><th>Date</th><th>Check-In</th><th>Check-Out</th><th>Hours</th></tr>
        </thead>
        <tbody>
          {dummyData.map((row, idx) => (
            <tr key={idx}>
              <td>{row.date}</td>
              <td>{row.checkIn}</td>
              <td>{row.checkOut}</td>
              <td>{row.hours}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

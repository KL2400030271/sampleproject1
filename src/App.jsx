/* eslint-disable */
import { useState } from "react";
import "./App.css";

function App() {
  const today = new Date();
  const year = 2025;
  const month = 9; // October (0 = Jan, 9 = Oct)

  const [selectedDate, setSelectedDate] = useState(null);

  const events = [
    { date: "2025-10-01", title: "Team Meeting", description: "Project planning and discussion." },
    { date: "2025-10-15", title: "Exam Day", description: "Midterm exam in React." },
    { date: "2025-10-20", title: "Hackathon", description: "24-hour coding event!" },
    { date: "2025-10-25", title: "Workshop", description: "React Hooks and Redux Toolkit." },
  ];

  // Generate array of all days in October 2025
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const handleDateClick = (day) => {
    const formattedDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(formattedDate);
  };

  const selectedEvents = events.filter((event) => event.date === selectedDate);

  return (
    <div className="App">
      <h1>📅 Calendar Events</h1>
      <h2>October 2025</h2>

      <div className="calendar">
        {days.map((day) => {
          const formattedDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const isSelected = selectedDate === formattedDate;
          const hasEvent = events.some((e) => e.date === formattedDate);

          return (
            <div
              key={day}
              className={`day ${isSelected ? "selected" : ""} ${hasEvent ? "has-event" : ""}`}
              onClick={() => handleDateClick(day)}
            >
              {day}
            </div>
          );
        })}
      </div>

      <div className="events">
        {selectedDate ? (
          selectedEvents.length > 0 ? (
            selectedEvents.map((event, index) => (
              <div key={index} className="event-card">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>
            ))
          ) : (
            <p>No events on this date.</p>
          )
        ) : (
          <p>Click a date to view events.</p>
        )}
      </div>
    </div>
  );
}

export default App;

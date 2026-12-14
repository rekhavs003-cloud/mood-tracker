
import React, { useState } from "react";
import "./MoodCalendar.css";

const moodInfo = {
  Happy: { name: "Happy", emoji: "😊" },
  Unhappy: { name: "Unhappy", emoji: "😢" },
  Angry: { name: "Angry", emoji: "😠" },
  "Anxious/Stressed": {
    name: "Anxious/Stressed",
    emoji: "😰"
  },
  Calm: { name: "Calm", emoji: "😐" }
};

function MoodCalendar({ moodEntries = [] }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const entries = moodEntries || [];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleString("default", {
    month: "long"
  });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  function previousMonth() {
    setCurrentDate(new Date(year, month - 1, 1));
  }

  function nextMonth() {
    setCurrentDate(new Date(year, month + 1, 1));
  }

  // Get all mood entries for a particular date.
  function getEntriesForDay(day) {
    const monthNumber = String(month + 1).padStart(2, "0");
    const dayNumber = String(day).padStart(2, "0");

    const dateString = `${year}-${monthNumber}-${dayNumber}`;

    return entries.filter(
      (entry) => entry.date === dateString
    );
  }

  const calendarDays = [];

  // Empty spaces before the first day.
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(
      <div
        className="calendar-cell empty-cell"
        key={`empty-${i}`}
      ></div>
    );
  }

  // Create calendar days.
  for (let day = 1; day <= daysInMonth; day++) {
    const dayEntries = getEntriesForDay(day);

    // Display only the latest mood entry.
    const latestEntry = dayEntries[dayEntries.length - 1];

    calendarDays.push(
      <div
        className={`calendar-cell ${
          latestEntry ? "has-mood" : ""
        }`}
        key={day}
      >
        <span className="day-number">
          {day}
        </span>

        {latestEntry && (
          <div className="mood-display">
            <span
              className="mood-emoji"
              title={
                moodInfo[latestEntry.mood]?.name ||
                latestEntry.mood
              }
            >
              {moodInfo[latestEntry.mood]?.emoji || "❓"}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <section className="calendar-section">

      <div className="calendar-navigation">
        <button onClick={previousMonth}>
          ← Previous
        </button>

        <h2>
          {monthName} {year}
        </h2>

        <button onClick={nextMonth}>
          Next →
        </button>
      </div>

      <div className="calendar">
        <div className="weekday-row">
          <div>Sun</div>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
        </div>

        <div className="calendar-grid">
          {calendarDays}
        </div>
      </div>

      <div className="mood-legend">
        <span>😊 Happy</span>
        <span>😢 Unhappy</span>
        <span>😠 Angry</span>
        <span>😰 Anxious/Stressed</span>
        <span>😐 Calm</span>
      </div>

    </section>
  );
}

export default MoodCalendar;

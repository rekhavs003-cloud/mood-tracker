
import React, { useState } from "react";
import "./WeeklyMoodReport.css";

function WeeklyMoodReport({ moodEntries = [] }) {
  const [selectedWeek, setSelectedWeek] = useState("this");

  const moods = [
    { name: "Happy", emoji: "😊", className: "happy" },
    { name: "Unhappy", emoji: "😢", className: "unhappy" },
    { name: "Angry", emoji: "😠", className: "angry" },
    { name: "Anxious/Stressed", emoji: "😰", className: "anxious" },
    { name: "Calm", emoji: "😐", className: "calm" }
  ];

  // Mood levels used in the trend graph
  const moodScores = {
    Unhappy: 1,
    Angry: 2,
    "Anxious/Stressed": 3,
    Calm: 4,
    Happy: 5
  };

  const today = new Date();

  const currentWeekStart = new Date(today);
  currentWeekStart.setHours(0, 0, 0, 0);
  currentWeekStart.setDate(today.getDate() - today.getDay());

  const selectedWeekStart = new Date(currentWeekStart);

  if (selectedWeek === "last") {
    selectedWeekStart.setDate(
        selectedWeekStart.getDate() - 7
    );
  }

  if (selectedWeek === "twoWeeksAgo") {
    selectedWeekStart.setDate(
        selectedWeekStart.getDate() - 14
    );
  }

  const selectedWeekEnd = new Date(selectedWeekStart);
  selectedWeekEnd.setDate(selectedWeekStart.getDate() + 7);

  const moodCounts = {
    Happy: 0,
    Unhappy: 0,
    Angry: 0,
    "Anxious/Stressed": 0,
    Calm: 0
  };

  const dailyMoods = {};

  function getDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  moodEntries.forEach((entry) => {
    if (!entry.date || !entry.mood) {
      return;
    }

    const [year, month, day] = entry.date.split("-").map(Number);

    const entryDate = new Date(year, month - 1, day);

    if (
        entryDate >= selectedWeekStart &&
        entryDate < selectedWeekEnd
    ) {
      if (moodCounts[entry.mood] !== undefined) {
        moodCounts[entry.mood]++;
      }

      const score = moodScores[entry.mood];

      if (score !== undefined) {
        const dateKey = getDateKey(entryDate);

        if (!dailyMoods[dateKey]) {
          dailyMoods[dateKey] = [];
        }

        dailyMoods[dateKey].push(score);
      }
    }
  });

  // Prepare seven days for the line graph
  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(selectedWeekStart);
    date.setDate(selectedWeekStart.getDate() + index);

    const dateKey = getDateKey(date);
    const scores = dailyMoods[dateKey] || [];

    const averageMood =
        scores.length > 0
            ? scores.reduce((total, score) => total + score, 0) /
            scores.length
            : null;

    return {
      date,
      dateKey,
      score: averageMood,
      label: date.toLocaleDateString("en-US", {
        weekday: "short"
      })
    };
  });

  // Graph coordinates
  // Extra space at the top keeps emojis fully visible
  const chartPoints = weekDays
      .map((day, index) => {
        if (day.score === null) {
          return null;
        }

        return {
          ...day,
          x: 55 + index * 100,
          y: 175 - ((day.score - 1) / 4) * 120
        };
      })
      .filter(Boolean);

  const linePoints = chartPoints
      .map((point) => `${point.x},${point.y}`)
      .join(" ");

  function getWeeklyNote() {
    const happyDays = moodCounts.Happy;

    const totalEntries = Object.values(moodCounts).reduce(
        (total, number) => total + number,
        0
    );

    if (totalEntries === 0) {
      return "🌱 No mood entries for this week. Try recording your mood each day.";
    }

    if (happyDays >= 3) {
      return "🌟 Great week! You had 3 or more happy days. Keep enjoying those positive moments!";
    }

    if (happyDays === 2) {
      return "🌱 You had two happy days this week. Keep checking in with yourself!";
    }

    if (happyDays === 1) {
      return "💛 You had one happy day this week. Hooray! Keep spreading those positive vibes!";
    }

    return "💛 This week may have been difficult. Take care of yourself and keep checking in with your mood.";
  }

  return (
      <section className="weekly-report">

        <div className="report-heading">
          <h2>📊 Weekly Mood Report</h2>
          <p>Compare your mood for different weeks.</p>
        </div>

        <div className="week-filter">
          <label htmlFor="week">Choose a week:</label>

          <select
              id="week"
              value={selectedWeek}
              onChange={(event) => setSelectedWeek(event.target.value)}
          >
            <option value="this">This Week</option>
            <option value="last">Last Week</option>
            <option value="twoWeeksAgo">Two Weeks Ago</option>
          </select>
        </div>

        {/* Mood Trend Line Graph */}
        <div className="mood-chart">
          <h3>Your Mood Journey 🌈</h3>

          <p className="chart-description">
            See how your mood changes throughout the week.
          </p>

          {chartPoints.length === 0 ? (
              <p className="no-mood-data">
                🌱 No mood entries for this week yet.
              </p>
          ) : (
              <>
                <div className="trend-chart">
                  <svg
                      viewBox="0 0 700 230"
                      role="img"
                      aria-label="Weekly mood trend line graph"
                  >

                    {/* Horizontal grid lines and mood levels */}
                    {[1, 2, 3, 4, 5].map((level) => {
                      const y = 175 - ((level - 1) / 4) * 120;

                      return (
                          <g key={level}>
                            <line
                                x1="40"
                                y1={y}
                                x2="660"
                                y2={y}
                                className="chart-grid-line"
                            />

                            <text
                                x="20"
                                y={y + 5}
                                className="chart-axis-label"
                                textAnchor="middle"
                            >
                              {level}
                            </text>
                          </g>
                      );
                    })}

                    {/* Connect mood points */}
                    {chartPoints.length > 1 && (
                        <polyline
                            points={linePoints}
                            className="mood-trend-line"
                            fill="none"
                        />
                    )}

                    {/* Mood points and emojis */}
                    {chartPoints.map((point) => (
                        <g key={point.dateKey}>
                          <circle
                              cx={point.x}
                              cy={point.y}
                              r="7"
                              className="mood-trend-point"
                          />

                          <text
                              x={point.x}
                              y={point.y - 22}
                              className="mood-point-label"
                              textAnchor="middle"
                          >
                            {
                              moods.find(
                                  (mood) =>
                                      moodScores[mood.name] ===
                                      Math.round(point.score)
                              )?.emoji
                            }
                          </text>
                        </g>
                    ))}

                    {/* Day labels */}
                    {weekDays.map((day, index) => (
                        <text
                            key={day.dateKey}
                            x={55 + index * 100}
                            y="195"
                            className="chart-day-label"
                            textAnchor="middle"
                        >
                          {day.label}
                        </text>
                    ))}

                  </svg>
                </div>

                <div className="mood-scale">
                  <span>1 – Unhappy 😢</span>
                  <span>2 – Angry 😠</span>
                  <span>3 – Anxious 😰</span>
                  <span>4 – Calm 😐</span>
                  <span>5 – Happy 😊</span>
                </div>
              </>
          )}
        </div>

        {/* Weekly Note */}
        <div className="weekly-note">
          <h3>💌 Your Weekly Note</h3>
          <p>{getWeeklyNote()}</p>
        </div>

      </section>
  );
}

export default WeeklyMoodReport;

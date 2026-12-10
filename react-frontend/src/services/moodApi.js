
const API_URL = "http://localhost:8080/api/moods";

// Get all mood entries
export async function getMoodEntries() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to load mood entries");
  }

  return response.json();
}

// Add a new mood entry
export async function addMoodEntry(moodEntry) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(moodEntry)
  });

  if (!response.ok) {
    throw new Error("Failed to save mood entry");
  }

  return response.json();
}

// Update an existing mood entry
export async function updateMoodEntry(moodEntry) {
  const response = await fetch(`${API_URL}/${moodEntry.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(moodEntry)
  });

  if (!response.ok) {
    throw new Error("Failed to update mood entry");
  }

  return response.json();
}

// Delete a mood entry
export async function deleteMoodEntry(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Failed to delete mood entry");
  }
}

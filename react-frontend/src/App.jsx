
import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Journal from "./pages/Journal";
import Calendar from "./pages/Calendar";
import Login from "./pages/login";
import CreateAccount from "./pages/CreateAccount";

import {
    getMoodEntries,
    addMoodEntry as saveMoodEntry,
    updateMoodEntry as saveUpdatedMoodEntry,
    deleteMoodEntry as removeMoodEntry
} from "./services/moodApi";

import "./App.css";

function App() {
    const [moodEntries, setMoodEntries] = useState([]);
    const [error, setError] = useState("");

    const [loggedInUser, setLoggedInUser] = useState(
        localStorage.getItem("loggedInUser") || ""
    );

    // Load mood entries from the backend.
    useEffect(() => {
        async function loadMoodEntries() {
            try {
                const entries = await getMoodEntries();
                setMoodEntries(entries);
            } catch (error) {
                setError("Could not load mood entries. Please check the backend.");
            }
        }

        loadMoodEntries();
    }, []);

    // Login
    function handleLogin(username) {
        localStorage.setItem("loggedInUser", username);
        setLoggedInUser(username);
    }

    // Logout
    function handleLogout() {
        localStorage.removeItem("loggedInUser");
        setLoggedInUser("");
    }

    // Add mood entry
    async function addMoodEntry(newEntry) {
        try {
            setError("");

            const savedEntry = await saveMoodEntry(newEntry);

            setMoodEntries((currentEntries) => [
                ...currentEntries,
                savedEntry
            ]);
        } catch (error) {
            setError("Could not save mood entry. Please try again.");
        }
    }

    // Delete mood entry
    async function deleteMoodEntry(id) {
        try {
            setError("");

            await removeMoodEntry(id);

            setMoodEntries((currentEntries) =>
                currentEntries.filter((entry) => entry.id !== id)
            );
        } catch (error) {
            setError("Could not delete mood entry. Please try again.");
        }
    }

    // Update mood entry
    async function updateMoodEntry(updatedEntry) {
        try {
            setError("");

            const savedEntry = await saveUpdatedMoodEntry(updatedEntry);

            setMoodEntries((currentEntries) =>
                currentEntries.map((entry) =>
                    entry.id === savedEntry.id
                        ? savedEntry
                        : entry
                )
            );
        } catch (error) {
            setError("Could not update mood entry. Please try again.");
        }
    }

    return (
        <div className="app">

            <Header
                loggedInUser={loggedInUser}
                onLogout={handleLogout}
            />

            <main>

                {error && (
                    <p className="form-error">
                        {error}
                    </p>
                )}

                <Routes>

                    {/* Main URL */}
                    <Route
                        path="/"
                        element={
                            loggedInUser ? (
                                <Navigate to="/home" replace />
                            ) : (
                                <Navigate to="/login" replace />
                            )
                        }
                    />

                    {/* Login */}
                    <Route
                        path="/login"
                        element={
                            loggedInUser ? (
                                <Navigate to="/home" replace />
                            ) : (
                                <Login onLogin={handleLogin} />
                            )
                        }
                    />

                    {/* Create Account */}
                    <Route
                        path="/register"
                        element={
                            loggedInUser ? (
                                <Navigate to="/home" replace />
                            ) : (
                                <CreateAccount />
                            )
                        }
                    />

                    {/* Home */}
                    <Route
                        path="/home"
                        element={
                            loggedInUser ? (
                                <Home />
                            ) : (
                                <Navigate to="/login" replace />
                            )
                        }
                    />

                    {/* Journal */}
                    <Route
                        path="/journal"
                        element={
                            loggedInUser ? (
                                <Journal
                                    moodEntries={moodEntries}
                                    addMoodEntry={addMoodEntry}
                                    deleteMoodEntry={deleteMoodEntry}
                                    updateMoodEntry={updateMoodEntry}
                                />
                            ) : (
                                <Navigate to="/login" replace />
                            )
                        }
                    />

                    {/* Calendar */}
                    <Route
                        path="/calendar"
                        element={
                            loggedInUser ? (
                                <Calendar moodEntries={moodEntries} />
                            ) : (
                                <Navigate to="/login" replace />
                            )
                        }
                    />

                    {/* About */}
                    <Route
                        path="/about"
                        element={
                            loggedInUser ? (
                                <About />
                            ) : (
                                <Navigate to="/login" replace />
                            )
                        }
                    />

                    {/* Unknown URL */}
                    <Route
                        path="*"
                        element={
                            <Navigate
                                to={loggedInUser ? "/home" : "/login"}
                                replace
                            />
                        }
                    />

                </Routes>

            </main>

            <Footer />

        </div>
    );
}

export default App;

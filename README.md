# 🌿 MOOD TRACKER

### Track Your Mood. Understand Your Emotions.

**Full-Stack Mood Tracking Application**

`REACT` · `JAVA SPRING BOOT` · `MYSQL`

*LaunchCode Unit 2 Project Documentation*

---

## 🌱 About the Project

Mood Tracker is a full-stack mood and emotional wellness web application built to help users record their daily feelings, track energy levels, and reflect on emotional patterns over time in one place.

Designed with a React frontend and a Java Spring Boot backend backed by MySQL, it combines persistent CRUD workflows, user registration and login, and responsive layouts so users can log journal entries, browse a monthly mood calendar, and review weekly mood trend graphs from desktop or mobile devices.

---

## 🍃 Features

### 1. Account Access & Security

- **User Registration & Login:** Account creation and sign-in functionality backed by persistent MySQL storage.
- **Password Hashing:** User passwords are hashed with BCrypt before being saved to the database.

### 2. Mood Journal & Entry Management

- **Full CRUD Operations:** Create, view, edit, and delete daily mood journal entries with dates, mood categories, energy levels, and personal notes.
- **Mood Categories:** Happy, Unhappy, Angry, Anxious/Stressed, and Calm.
- **Energy Tracking:** High, Good, Okay, Low, and Very Low.

### 3. Calendar, Analytics & Responsive UI

- **Monthly Mood Calendar:** View recorded moods organized by date across an interactive monthly calendar.
- **Weekly Mood Report & Trend Graph:** Review weekly summaries and visualize emotional shifts over time.
- **Responsive Design:** Adapts across desktop, tablet, and mobile screen sizes using Flexbox, CSS Grid, and media queries.

---

## 📸 Key Visuals

### Application Screenshots

Add your actual application screenshots here:

- **Home & Navigation Overview**
- **Login & Create Account Pages**
- **Journal & Mood Entry Form**
- **Monthly Mood Calendar**
- **Weekly Mood Report & Trend Graph**

---

## 🛠️ Tech Stack

This application uses a client-server architecture with a React single-page frontend and a RESTful Java Spring Boot backend.

### Front End — `react-frontend`

| Technology | Description |
|---|---|
| React | Component-based UI with hooks and state management |
| JavaScript (ES6+) | Client-side application logic |
| React Router | Client-side navigation |
| Vite | Development server and production bundler |
| HTML5 | Application structure |
| CSS3 | Responsive styling using Flexbox, Grid, and media queries |
| Fetch API | Communication with backend REST endpoints |

### Back End — `moodtracker`

| Technology | Description |
|---|---|
| Java (JDK 21) | Backend programming language |
| Spring Boot & Spring Web | REST API development |
| Spring Data JPA / Hibernate | Database persistence and ORM |
| BCrypt | Password hashing |
| Maven | Dependency management and build automation |

### Database

- **MySQL:** Relational database for persistent storage.
- **MySQL Workbench:** Database management and inspection.

---

## 🚀 Installation & Running Locally

### Prerequisites

- Java JDK 21
- Node.js and npm
- MySQL Server
- Git
- MySQL Workbench (recommended)

 User

Stores registered user account information.

| Field | Description |
|---|---|
| `id` | Unique user identifier |
| `username` | Login username |
| `password` | BCrypt-hashed password |

### MoodEntry

Stores individual daily mood journal entries.

| Field | Description |
|---|---|
| `id` | Unique mood entry identifier |
| `date` | Mood entry date |
| `mood` | Selected mood |
| `energyLevel` | Recorded energy level |
| `note` | Personal journal note |

---

## ⚙️ API Endpoints

The Spring Boot backend exposes RESTful JSON endpoints through `UserController` and `MoodEntryController`.

### User Accounts — `/api/users`

| HTTP Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/users/register` | Register a new account | Public |
| POST | `/api/users/login` | Authenticate login credentials | Public |

### Mood Entries — `/api/moods`

| HTTP Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/moods` | Retrieve all mood entries | Public |
| GET | `/api/moods/{id}` | Retrieve a mood entry by ID | Public |
| POST | `/api/moods` | Create a mood entry | Public |
| PUT | `/api/moods/{id}` | Update a mood entry | Public |
| DELETE | `/api/moods/{id}` | Delete a mood entry | Public |

**Authentication Note:** Registration, login, and BCrypt password hashing are implemented. Session/token-based authentication and user-specific authorization are future improvements.

---

## 🧪 Testing & Build

### Frontend Production Build

Run inside the `react-frontend` directory:

```powershell
npm.cmd run build
```

**Verified:** The frontend production build completed successfully.

### Backend Build

Run inside the `moodtracker` directory:

```powershell
.\mvnw.cmd clean package
```

### Manual Testing Checklist

- [ ] Create, view, edit, and delete mood entries.
- [ ] Verify database persistence.
- [ ] Test user registration and login.
- [ ] Navigate the monthly mood calendar.
- [ ] Review weekly mood reports and trend graphs.
- [ ] Check responsive layouts on different screen sizes.

---

## 🔮 Unsolved Problems & Future Features

- **Session & Token Authentication:** Implement JWT or session-based authentication and route protection.
- **User-Scoped Mood History:** Associate mood entries with individual user accounts so each user views only their own entries.
- **Mood Search & Filtering:** Filter entries by mood, energy level, and date.
- **Daily Check-In Reminders:** Add optional reminders to record daily moods.
- **Enhanced Analytics:** Introduce monthly and yearly mood reports.

---

# 📓 AI Journal App

A full-stack journaling application where users can write daily entries and get AI-powered mood analysis, theme detection, and personalized advice — powered by Groq's LLaMA model.

---

## ✨ Features

- **User Authentication** — Secure signup and login with JWT tokens
- **Journal Entries** — Create, read, update and delete personal journal entries
- **Mood Tracking** — Tag each entry with a mood (happy, sad, anxious, excited, calm, tired, angry)
- **AI Analysis** — Get instant AI-powered insights on any entry including:
  - Mood analysis
  - Key themes detection
  - Personalized advice
- **Protected Routes** — All journal data is private and tied to the logged-in user

---

## 🛠️ Tech Stack

**Frontend**
- React.js
- Axios
- React Router DOM
- Tailwind CSS
- Context API (state management)

**Backend**
- Node.js
- Express.js
- MongoDB + Mongoose
- JSON Web Tokens (JWT)
- Groq SDK (AI — LLaMA 3.3 70B)

---

## 📁 Project Structure

```
full-stack-ai-journal-app/
│
├── backend/
│   ├── config/
│   │   └── groq.js           # Groq AI client setup
│   ├── controller/
│   │   ├── notes.js          # Journal CRUD logic
│   │   ├── user.js           # Auth logic
│   │   └── ai.js             # AI analysis logic
│   ├── models/
│   │   ├── notes.js          # Journal entry schema
│   │   └── user.js           # User schema
│   ├── Routes/
│   │   ├── notes.js          # Journal routes
│   │   ├── user.js           # Auth routes
│   │   └── ai.js             # AI routes
│   ├── .env                  # Environment variables
│   ├── connection.js         # MongoDB connection
│   ├── jwtAuth.js            # JWT middleware
│   └── index.js              # Entry point
│
└── frontend/
    └── src/
        ├── context/
        │   └── userContextProvider.jsx
        ├── pages/
        │   ├── Homepage.jsx
        │   ├── Content1.jsx  # Create entry form
        │   ├── Content2.jsx  # Journal cards + AI
        │   └── Login.jsx
        └── main.jsx
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js installed
- MongoDB running locally or a MongoDB Atlas connection string
- Groq API key (free at [console.groq.com](https://console.groq.com))

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/ai-journal-app.git
cd ai-journal-app
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GROQ_API_KEY=your_groq_api_key
```

Start the backend server:

```bash
node index.js
# or with nodemon
nodemon index.js
```

### 3. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be running at `http://localhost:5173`

---

## 🔌 API Endpoints

### Auth Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/user/register` | Register a new user |
| POST | `/api/user/login` | Login and get JWT token |

### Journal Routes (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Get all notes for logged-in user |
| POST | `/api/notes` | Create a new journal entry |
| PUT | `/api/notes/:id` | Update an existing entry |
| DELETE | `/api/notes/:id` | Delete an entry |

### AI Routes (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/analyze` | Analyze a journal entry with AI |

#### AI Request Body
```json
{
  "title": "Rough day at work",
  "description": "My manager criticized me in front of everyone...",
  "mood": "anxious"
}
```

#### AI Response
```json
{
  "success": true,
  "analysis": "1. Mood Analysis: ...\n2. Key Themes: ...\n3. Advice: ..."
}
```

---

## 🧠 How AI Integration Works

1. User clicks **"✨ Analyze with AI"** on any journal card
2. Frontend sends the entry (title, description, mood) to `/api/ai/analyze`
3. Backend passes the entry to **Groq's LLaMA 3.3 70B model** with a system prompt that acts as an empathetic journal companion
4. AI responds with mood analysis, key themes, and personalized advice
5. Response is displayed directly on the journal card

---

## 📸 Screenshots

> Add screenshots of your app here

---

## 🔮 Future Improvements

- Weekly reflection summary (analyze last 7 entries at once)
- Mood trend charts over time
- Export journal entries as PDF
- Dark mode
- Mobile responsive design
- Migrate to Next.js + TypeScript

---

## 👨‍💻 Author

Built with ❤️ as a project-based learning exercise to learn full-stack development and AI integration.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
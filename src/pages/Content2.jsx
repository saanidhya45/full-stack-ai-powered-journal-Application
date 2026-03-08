import React from 'react'
import { useUserContext } from '../context/userContextProvider'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const moodConfig = {
  happy:   { emoji: "😊", color: "#F59E0B", bg: "#FFFBEB", border: "#FDE68A", label: "Happy" },
  sad:     { emoji: "😢", color: "#3B82F6", bg: "#EFF6FF", border: "#BFDBFE", label: "Sad" },
  anxious: { emoji: "😰", color: "#8B5CF6", bg: "#F5F3FF", border: "#DDD6FE", label: "Anxious" },
  neutral: { emoji: "😐", color: "#6B7280", bg: "#F9FAFB", border: "#E5E7EB", label: "Neutral" },
  excited: { emoji: "🤩", color: "#EC4899", bg: "#FDF2F8", border: "#FBCFE8", label: "Excited" },
  angry:   { emoji: "😠", color: "#EF4444", bg: "#FEF2F2", border: "#FECACA", label: "Angry" },
}

const getMood = (mood) => moodConfig[mood?.toLowerCase()] || moodConfig.neutral

const formatDate = (dateStr) => {
  if (!dateStr) return ""
  const d = new Date(dateStr)
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
}

const Content2 = () => {
  const { Notes, setNotes } = useUserContext()
  const navigate = useNavigate()
  const [editingId, setEditingId] = React.useState(null)
  const [editTitle, setEditTitle] = React.useState("")
  const [editDescription, setEditDescription] = React.useState("")
  const [editMood, setEditMood] = React.useState("")
  const [aiAnalysis, setAiAnalysis] = React.useState({})
  const [loadingId, setLoadingId] = React.useState(null)
  const [expandedId, setExpandedId] = React.useState(null)

  const startEdit = (note) => {
    setEditingId(note._id)
    setEditTitle(note.title)
    setEditDescription(note.description)
    setEditMood(note.mood)
  }

  const analyzeWithAI = async (note) => {
    try {
      setLoadingId(note._id)
      const token = localStorage.getItem("accessToken")
      const res = await axios.post(
        "http://localhost:8000/api/ai/analyze",
        { title: note.title, description: note.description, mood: note.mood },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setAiAnalysis(prev => ({ ...prev, [note._id]: res.data.analysis }))
      setExpandedId(note._id)
    } catch (error) {
      console.log(error.response)
    } finally {
      setLoadingId(null)
    }
  }

  const updateNote = async (id) => {
    try {
      const token = localStorage.getItem("accessToken")
      const res = await axios.put(
        `http://localhost:8000/api/notes/${id}`,
        { title: editTitle, description: editDescription, mood: editMood },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setNotes(prev => prev.map(note => note._id === id ? res.data.updatedNote : note))
      setEditingId(null)
    } catch (error) {
      console.log(error.response)
    }
  }

  const deleteNoteFromDb = async (id) => {
    try {
      const token = localStorage.getItem("accessToken")
      await axios.delete(`http://localhost:8000/api/notes/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setNotes(prev => prev.filter(note => note._id !== id))
    } catch (error) {
      console.log(error.response)
      navigate('/login')
    }
  }

  if (!Notes || Notes.length === 0) {
    return (
      <div style={styles.emptyContainer}>
        <div style={styles.emptyIcon}>📓</div>
        <p style={styles.emptyTitle}>No journal entries yet</p>
        <p style={styles.emptySubtitle}>Start writing your first entry to see it here</p>
      </div>
    )
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        .journal-card {
          background: #fff;
          border-radius: 20px;
          padding: 24px;
          width: 300px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.07);
          border: 1px solid #f0f0f0;
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          font-family: 'DM Sans', sans-serif;
        }
        .journal-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 28px rgba(0,0,0,0.11);
        }
        .card-title {
          font-family: 'Lora', serif;
          font-size: 18px;
          font-weight: 600;
          color: #1a1a2e;
          margin: 0;
          line-height: 1.4;
        }
        .card-description {
          font-size: 14px;
          color: #555;
          line-height: 1.7;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .mood-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 500;
          width: fit-content;
        }
        .card-date {
          font-size: 12px;
          color: #aaa;
          margin: 0;
        }
        .divider {
          border: none;
          border-top: 1px solid #f0f0f0;
          margin: 4px 0;
        }
        .action-row {
          display: flex;
          gap: 8px;
        }
        .btn-edit {
          flex: 1;
          padding: 9px;
          border-radius: 10px;
          border: 1.5px solid #E5E7EB;
          background: #fff;
          color: #374151;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s;
          font-family: 'DM Sans', sans-serif;
        }
        .btn-edit:hover {
          background: #F9FAFB;
          border-color: #D1D5DB;
        }
        .btn-delete {
          flex: 1;
          padding: 9px;
          border-radius: 10px;
          border: 1.5px solid #FEE2E2;
          background: #FFF5F5;
          color: #EF4444;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s;
          font-family: 'DM Sans', sans-serif;
        }
        .btn-delete:hover {
          background: #FEE2E2;
        }
        .btn-ai {
          width: 100%;
          padding: 11px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: #fff;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.1s;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: 0.2px;
        }
        .btn-ai:hover {
          opacity: 0.92;
          transform: scale(0.99);
        }
        .btn-ai:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .ai-response {
          background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%);
          border: 1px solid #DDD6FE;
          border-radius: 14px;
          padding: 14px;
          font-size: 13px;
          color: #4C1D95;
          line-height: 1.75;
          white-space: pre-wrap;
          animation: fadeIn 0.4s ease;
        }
        .ai-label {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #7C3AED;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .edit-input {
          width: 100%;
          padding: 9px 12px;
          border-radius: 10px;
          border: 1.5px solid #E5E7EB;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: border-color 0.15s;
          box-sizing: border-box;
          color: #1a1a2e;
        }
        .edit-input:focus {
          border-color: #818CF8;
        }
        .edit-textarea {
          width: 100%;
          padding: 9px 12px;
          border-radius: 10px;
          border: 1.5px solid #E5E7EB;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          resize: vertical;
          min-height: 90px;
          transition: border-color 0.15s;
          box-sizing: border-box;
          color: #1a1a2e;
        }
        .edit-textarea:focus {
          border-color: #818CF8;
        }
        .btn-save {
          flex: 1;
          padding: 9px;
          border-radius: 10px;
          border: none;
          background: #10B981;
          color: white;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: background 0.15s;
        }
        .btn-save:hover { background: #059669; }
        .btn-cancel {
          flex: 1;
          padding: 9px;
          border-radius: 10px;
          border: 1.5px solid #E5E7EB;
          background: #fff;
          color: #6B7280;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
        }
        .btn-cancel:hover { background: #F9FAFB; }
        .edit-label {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #9CA3AF;
          margin-bottom: 4px;
        }
        .loading-dots::after {
          content: '';
          animation: dots 1.2s steps(3, end) infinite;
        }
        @keyframes dots {
          0%   { content: '.'; }
          33%  { content: '..'; }
          66%  { content: '...'; }
          100% { content: ''; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .mood-select {
          width: 100%;
          padding: 9px 12px;
          border-radius: 10px;
          border: 1.5px solid #E5E7EB;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          background: #fff;
          color: #1a1a2e;
          cursor: pointer;
        }
        .mood-select:focus { border-color: #818CF8; }
      `}</style>

      <div style={styles.grid}>
        {Notes.map((value) => {
          const mood = getMood(value.mood)
          const isEditing = editingId === value._id
          const isLoading = loadingId === value._id
          const analysis = aiAnalysis[value._id]

          return (
            <div key={value._id} className="journal-card">
              {isEditing ? (
                <>
                  <p style={styles.editHeading}>✏️ Editing Entry</p>
                  <div>
                    <p className="edit-label">Title</p>
                    <input
                      className="edit-input"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="Entry title..."
                    />
                  </div>
                  <div>
                    <p className="edit-label">Description</p>
                    <textarea
                      className="edit-textarea"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      placeholder="Write your thoughts..."
                    />
                  </div>
                  <div>
                    <p className="edit-label">Mood</p>
                    <select
                      className="mood-select"
                      value={editMood}
                      onChange={(e) => setEditMood(e.target.value)}
                    >
                      {Object.entries(moodConfig).map(([key, val]) => (
                        <option key={key} value={key}>{val.emoji} {val.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="action-row">
                    <button className="btn-save" onClick={() => updateNote(value._id)}>Save</button>
                    <button className="btn-cancel" onClick={() => setEditingId(null)}>Cancel</button>
                  </div>
                </>
              ) : (
                <>
                  {/* Mood badge + date row */}
                  <div style={styles.topRow}>
                    <span
                      className="mood-badge"
                      style={{ background: mood.bg, border: `1px solid ${mood.border}`, color: mood.color }}
                    >
                      {mood.emoji} {mood.label}
                    </span>
                    {value.date && <p className="card-date">{formatDate(value.date)}</p>}
                  </div>

                  {/* Title */}
                  <p className="card-title">{value.title}</p>

                  <hr className="divider" />

                  {/* Description */}
                  <p className="card-description">{value.description}</p>

                  {/* Action buttons */}
                  <div className="action-row" style={{ marginTop: 4 }}>
                    <button className="btn-edit" onClick={() => startEdit(value)}>✏️ Edit</button>
                    <button className="btn-delete" onClick={() => deleteNoteFromDb(value._id)}>🗑️ Delete</button>
                  </div>

                  {/* AI Analyze button */}
                  <button
                    className="btn-ai"
                    onClick={() => analyzeWithAI(value)}
                    disabled={isLoading}
                  >
                    {isLoading
                      ? <span>✨ Analyzing<span className="loading-dots" /></span>
                      : analysis ? "✨ Re-analyze with AI" : "✨ Analyze with AI"
                    }
                  </button>

                  {/* AI Response */}
                  {analysis && (
                    <div className="ai-response">
                      <div className="ai-label">✦ AI Insight</div>
                      {analysis}
                    </div>
                  )}
                </>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}

const styles = {
  grid: {
    minHeight: "100vh",
    width: "100%",
    background: "linear-gradient(145deg, #f8f7ff 0%, #f0f4ff 100%)",
    padding: "40px",
    display: "flex",
    flexWrap: "wrap",
    gap: "24px",
    alignItems: "flex-start",
  },
  emptyContainer: {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(145deg, #f8f7ff 0%, #f0f4ff 100%)",
    gap: "12px",
    fontFamily: "'DM Sans', sans-serif",
  },
  emptyIcon: { fontSize: "56px" },
  emptyTitle: { fontSize: "22px", fontWeight: "600", color: "#1a1a2e", margin: 0, fontFamily: "'Lora', serif" },
  emptySubtitle: { fontSize: "15px", color: "#9CA3AF", margin: 0 },
  topRow: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  editHeading: { fontFamily: "'Lora', serif", fontWeight: "600", fontSize: "16px", color: "#1a1a2e", margin: 0 },
}

export default Content2
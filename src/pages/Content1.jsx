import React from 'react'
import { useUserContext } from '../context/userContextProvider'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const moods = [
  { value: "happy",   emoji: "😊", label: "Happy",   color: "#F59E0B", bg: "#FFFBEB" },
  { value: "sad",     emoji: "😢", label: "Sad",     color: "#3B82F6", bg: "#EFF6FF" },
  { value: "angry",   emoji: "😠", label: "Angry",   color: "#EF4444", bg: "#FEF2F2" },
  { value: "stress",  emoji: "😰", label: "Stress",  color: "#8B5CF6", bg: "#F5F3FF" },
  { value: "excited", emoji: "🤩", label: "Excited", color: "#EC4899", bg: "#FDF2F8" },
  { value: "calm",    emoji: "😌", label: "Calm",    color: "#10B981", bg: "#ECFDF5" },
  { value: "tired",   emoji: "😴", label: "Tired",   color: "#6B7280", bg: "#F9FAFB" },
]

const Content1 = () => {
  const { Title, setTitle, Description, setDescription, Mood, setMood, Notes, setNotes } = useUserContext()
  const navigate = useNavigate()
  const [loading, setLoading] = React.useState(false)
  const [success, setSuccess] = React.useState(false)

  const selectedMood = moods.find(m => m.value === Mood)

  const handleUserNotes = async () => {
    if (!Title.trim() || !Description.trim() || !Mood) return
    try {
      setLoading(true)
      const token = localStorage.getItem("accessToken")
      const res = await axios.post(
        "http://localhost:8000/api/notes",
        { title: Title, description: Description, mood: Mood },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setNotes(prev => [...prev, res.data.newNote])
      setTitle("")
      setDescription("")
      setMood("")
      setSuccess(true)
      setTimeout(() => setSuccess(false), 2500)
    } catch (error) {
      console.log(error.response)
      navigate('/login')
    } finally {
      setLoading(false)
    }
  }

  const charCount = Description.length
  const maxChars = 500

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        .form-panel {
          height: 100vh;
          width: 33.333%;
          background: #fff;
          border-right: 1px solid #f0f0f0;
          display: flex;
          flex-direction: column;
          padding: 40px 32px;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow-y: auto;
        }

        .form-heading {
          font-family: 'Lora', serif;
          font-size: 26px;
          font-weight: 600;
          color: #1a1a2e;
          margin: 0 0 4px 0;
        }

        .form-subheading {
          font-size: 14px;
          color: #9CA3AF;
          margin: 0 0 32px 0;
        }

        .field-label {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #9CA3AF;
          margin-bottom: 8px;
          display: block;
        }

        .form-input {
          width: 100%;
          padding: 12px 16px;
          border-radius: 12px;
          border: 1.5px solid #E5E7EB;
          font-size: 15px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          box-sizing: border-box;
          color: #1a1a2e;
          background: #FAFAFA;
        }
        .form-input:focus {
          border-color: #818CF8;
          background: #fff;
          box-shadow: 0 0 0 4px rgba(129,140,248,0.1);
        }
        .form-input::placeholder { color: #C4C4C4; }

        .form-textarea {
          width: 100%;
          padding: 12px 16px;
          border-radius: 12px;
          border: 1.5px solid #E5E7EB;
          font-size: 15px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          resize: none;
          min-height: 140px;
          transition: border-color 0.2s, box-shadow 0.2s;
          box-sizing: border-box;
          color: #1a1a2e;
          background: #FAFAFA;
          line-height: 1.7;
        }
        .form-textarea:focus {
          border-color: #818CF8;
          background: #fff;
          box-shadow: 0 0 0 4px rgba(129,140,248,0.1);
        }
        .form-textarea::placeholder { color: #C4C4C4; }

        .mood-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }

        .mood-pill {
          padding: 8px 4px;
          border-radius: 10px;
          border: 1.5px solid #E5E7EB;
          background: #FAFAFA;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
          transition: all 0.15s;
          font-family: 'DM Sans', sans-serif;
        }
        .mood-pill:hover {
          border-color: #818CF8;
          background: #F5F3FF;
        }
        .mood-pill.selected {
          border-width: 2px;
        }
        .mood-emoji { font-size: 20px; }
        .mood-text {
          font-size: 11px;
          font-weight: 500;
          color: #6B7280;
        }
        .mood-pill.selected .mood-text {
          font-weight: 600;
        }

        .char-count {
          font-size: 12px;
          color: #D1D5DB;
          text-align: right;
          margin-top: 6px;
        }
        .char-count.near-limit { color: #F59E0B; }
        .char-count.at-limit { color: #EF4444; }

        .btn-submit {
          width: 100%;
          padding: 14px;
          border-radius: 14px;
          border: none;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          font-size: 15px;
          font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
          margin-top: 8px;
          letter-spacing: 0.2px;
        }
        .btn-submit:hover:not(:disabled) {
          opacity: 0.92;
          transform: scale(0.99);
        }
        .btn-submit:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .success-toast {
          position: absolute;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%);
          background: #10B981;
          color: white;
          padding: 10px 20px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          display: flex;
          align-items: center;
          gap: 6px;
          animation: slideUp 0.3s ease;
          white-space: nowrap;
          box-shadow: 0 4px 16px rgba(16,185,129,0.3);
        }

        .field-group {
          display: flex;
          flex-direction: column;
          margin-bottom: 22px;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateX(-50%) translateY(10px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>

      <div className="form-panel">
        {/* Header */}
        <p className="form-heading">New Entry</p>
        <p className="form-subheading">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>

        {/* Title */}
        <div className="field-group">
          <label className="field-label">Title</label>
          <input
            className="form-input"
            value={Title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What's on your mind today?"
          />
        </div>

        {/* Description */}
        <div className="field-group">
          <label className="field-label">Your thoughts</label>
          <textarea
            className="form-textarea"
            value={Description}
            onChange={(e) => {
              if (e.target.value.length <= maxChars) setDescription(e.target.value)
            }}
            placeholder="Write freely... this is your safe space."
          />
          <p className={`char-count ${charCount > 450 ? 'near-limit' : ''} ${charCount >= maxChars ? 'at-limit' : ''}`}>
            {charCount}/{maxChars}
          </p>
        </div>

        {/* Mood picker */}
        <div className="field-group">
          <label className="field-label">How are you feeling?</label>
          <div className="mood-grid">
            {moods.map((m) => (
              <button
                key={m.value}
                className={`mood-pill ${Mood === m.value ? 'selected' : ''}`}
                style={Mood === m.value ? {
                  borderColor: m.color,
                  background: m.bg,
                } : {}}
                onClick={() => setMood(m.value)}
                type="button"
              >
                <span className="mood-emoji">{m.emoji}</span>
                <span className="mood-text" style={Mood === m.value ? { color: m.color } : {}}>
                  {m.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          className="btn-submit"
          onClick={handleUserNotes}
          disabled={loading || !Title.trim() || !Description.trim() || !Mood}
        >
          {loading ? "Saving..." : "✦ Save Entry"}
        </button>

        {/* Success toast */}
        {success && (
          <div className="success-toast">
            ✓ Entry saved successfully!
          </div>
        )}
      </div>
    </>
  )
}

export default Content1
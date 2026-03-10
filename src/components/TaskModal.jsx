import { useState, useEffect, useRef } from "react";
import PriorityPicker from "./PriorityPicker";

export default function TaskModal({ onClose, onCreate }) {
  const [title,       setTitle]       = useState("");
  const [description, setDescription] = useState("");
  const [priority,    setPriority]    = useState("medium");
  const [error,       setError]       = useState("");
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
    const handleKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleSubmit = () => {
    if (!title.trim()) { setError("Title is required."); return; }
    onCreate(title.trim(), description.trim(), priority);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">New Task</h2>
          <span className="modal-badge">→ Todo</span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="field">
            <label className="field-label">Title <span className="required">*</span></label>
            <input
              ref={titleRef}
              className={`field-input${error ? " field-input--error" : ""}`}
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => { setTitle(e.target.value); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
            {error && <span className="field-error">{error}</span>}
          </div>

          <div className="field">
            <label className="field-label">Description <span className="optional">(optional)</span></label>
            <textarea
              className="field-input field-textarea"
              placeholder="Add more details about this task..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          <div className="field">
            <label className="field-label">Priority</label>
            <PriorityPicker value={priority} onChange={setPriority} />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-cancel-modal" onClick={onClose}>Cancel</button>
          <button className="btn-create" onClick={handleSubmit}>Create Task</button>
        </div>
      </div>
    </div>
  );
}

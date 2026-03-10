import { useState, useEffect, useRef } from "react";
import PriorityPicker from "./PriorityPicker";

export default function EditModal({ task, colId, onClose, onSave, onDelete }) {
  const [title,         setTitle]         = useState(task.title);
  const [description,   setDescription]   = useState(task.description || "");
  const [priority,      setPriority]      = useState(task.priority || "medium");
  const [error,         setError]         = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
    const handleKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleSave = () => {
    if (!title.trim()) { setError("Title is required."); return; }
    onSave(task.id, colId, title.trim(), description.trim(), priority);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">Edit Task</h2>
          <span className="modal-badge edit-badge">✎ Editing</span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="field">
            <label className="field-label">Title <span className="required">*</span></label>
            <input
              ref={titleRef}
              className={`field-input${error ? " field-input--error" : ""}`}
              placeholder="Task title"
              value={title}
              onChange={(e) => { setTitle(e.target.value); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
            />
            {error && <span className="field-error">{error}</span>}
          </div>

          <div className="field">
            <label className="field-label">Description <span className="optional">(optional)</span></label>
            <textarea
              className="field-input field-textarea"
              placeholder="Add more details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          <div className="field">
            <label className="field-label">Priority</label>
            <PriorityPicker value={priority} onChange={setPriority} />
          </div>

          <div className="field">
            <span className="field-label">Created</span>
            <span className="meta-value">{task.createdAt}</span>
          </div>
        </div>

        {confirmDelete ? (
          <div className="modal-footer delete-confirm">
            <span className="delete-confirm-text">Delete this task?</span>
            <button className="btn-cancel-modal" onClick={() => setConfirmDelete(false)}>Cancel</button>
            <button className="btn-delete-confirm" onClick={() => onDelete(task.id)}>Yes, Delete</button>
          </div>
        ) : (
          <div className="modal-footer">
            <button className="btn-delete" onClick={() => setConfirmDelete(true)} title="Delete task">🗑 Delete</button>
            <button className="btn-cancel-modal" onClick={onClose}>Cancel</button>
            <button className="btn-create" onClick={handleSave}>Save Changes</button>
          </div>
        )}
      </div>
    </div>
  );
}

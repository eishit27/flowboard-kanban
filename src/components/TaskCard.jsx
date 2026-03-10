import { useState } from "react";
import { PRIORITIES } from "../constants/priorities";

export default function TaskCard({
  task, color,
  canMoveLeft, canMoveRight,
  onMoveLeft, onMoveRight,
  onEdit, onDelete, onDragStart,
}) {
  const [dragging, setDragging] = useState(false);
  const priority = PRIORITIES.find((x) => x.id === task.priority);

  return (
    <div
      className={`task-card${dragging ? " task-card--dragging" : ""}`}
      style={{ "--card-color": color }}
      draggable
      onDragStart={(e) => {
        setDragging(true);
        onDragStart();
        e.dataTransfer.effectAllowed = "move";
      }}
      onDragEnd={() => setDragging(false)}
    >
      <div className="card-stripe" style={{ background: color }} />
      <div className="drag-handle" title="Drag to move">⠿</div>

      <div className="card-body" onClick={onEdit}>
        <div className="card-top-row">
          <p className="task-title">{task.title}</p>
          {priority && (
            <span
              className="priority-badge"
              style={{ color: priority.color, background: priority.bg, border: `1px solid ${priority.color}40` }}
            >
              <span className="p-dot" style={{ background: priority.color }} />
              {priority.label}
            </span>
          )}
        </div>
        {task.description && <p className="task-desc-preview">{task.description}</p>}
        <span className="task-date">{task.createdAt}</span>
      </div>

      <div className="card-actions card-actions--always">
        {canMoveLeft  && <button className="action-btn" onClick={(e) => { e.stopPropagation(); onMoveLeft();  }} title="Move left">←</button>}
        {canMoveRight && <button className="action-btn" onClick={(e) => { e.stopPropagation(); onMoveRight(); }} title="Move right">→</button>}
        <button className="action-btn edit-btn"   onClick={(e) => { e.stopPropagation(); onEdit();   }} title="Edit">✎</button>
        <button className="action-btn delete-btn" onClick={(e) => { e.stopPropagation(); onDelete(); }} title="Delete">✕</button>
      </div>
    </div>
  );
}

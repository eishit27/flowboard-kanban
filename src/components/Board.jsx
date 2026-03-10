import { useState } from "react";
import Column from "./Column";

export default function Board({
  columns, tasks, setTasks,
  dragOver, setDragOver, dragRef,
  handleDrop, addColumn,
  onEditTask, onDeleteTask,
  onAddTask, activeColIndex, setActiveColIndex,
  filterTasks, isFiltering,
}) {
  const [showAddColumn,   setShowAddColumn]   = useState(false);
  const [newColumnTitle,  setNewColumnTitle]  = useState("");

  const handleAddColumn = () => {
    if (!newColumnTitle.trim()) return;
    addColumn(newColumnTitle.trim());
    setNewColumnTitle("");
    setShowAddColumn(false);
  };

  return (
    <main className="board-wrapper">
      {/* Mobile column tabs */}
      <div className="mobile-tabs">
        {columns.map((col, i) => (
          <button
            key={col.id}
            className={`mobile-tab${activeColIndex === i ? " mobile-tab--active" : ""}`}
            style={{ "--tab-color": col.color }}
            onClick={() => setActiveColIndex(i)}
          >
            <span className="mobile-tab-dot" style={{ background: col.color }} />
            {col.title}
            <span className="mobile-tab-count">{filterTasks(tasks[col.id] || []).length}</span>
          </button>
        ))}
      </div>

      <div className="board">
        {columns.map((col, i) => (
          <Column
            key={col.id}
            column={col}
            tasks={filterTasks(tasks[col.id] || [])}
            allTaskCount={(tasks[col.id] || []).length}
            isFiltering={isFiltering}
            setTasks={setTasks}
            allTasks={tasks}
            columns={columns}
            onAddTask={onAddTask}
            isTodo={col.id === "todo"}
            isDragOver={dragOver === col.id}
            dragRef={dragRef}
            onDragOverCol={() => setDragOver(col.id)}
            onDragLeaveCol={() => setDragOver(null)}
            onDropCol={() => handleDrop(col.id)}
            onEditTask={onEditTask}
            onDeleteTask={(taskId) => onDeleteTask(taskId, col.id)}
            mobileHidden={i !== activeColIndex}
          />
        ))}

        <div className="add-column-area">
          {showAddColumn ? (
            <div className="add-column-form">
              <input
                autoFocus
                className="col-input"
                placeholder="Column name..."
                value={newColumnTitle}
                onChange={(e) => setNewColumnTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddColumn()}
              />
              <div className="form-actions">
                <button className="btn-confirm" onClick={handleAddColumn}>Add</button>
                <button className="btn-cancel"  onClick={() => setShowAddColumn(false)}>✕</button>
              </div>
            </div>
          ) : (
            <button className="add-column-btn" onClick={() => setShowAddColumn(true)}>
              <span>+</span> Add Column
            </button>
          )}
        </div>
      </div>
    </main>
  );
}

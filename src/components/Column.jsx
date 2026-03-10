import TaskCard from "./TaskCard";

export default function Column({
  column, tasks, allTaskCount, isFiltering,
  setTasks, allTasks, columns,
  onAddTask, isTodo,
  isDragOver, dragRef,
  onDragOverCol, onDragLeaveCol, onDropCol,
  onEditTask, onDeleteTask,
  mobileHidden,
}) {
  const colIndex = columns.findIndex((c) => c.id === column.id);

  const handleMoveTask = (task, direction) => {
    const targetIndex = colIndex + direction;
    if (targetIndex < 0 || targetIndex >= columns.length) return;
    const targetId = columns[targetIndex].id;
    setTasks({
      ...allTasks,
      [column.id]: (allTasks[column.id] || []).filter((t) => t.id !== task.id),
      [targetId]:  [...(allTasks[targetId] || []), task],
    });
  };

  return (
    <div
      className={`column${isDragOver ? " column--drag-over" : ""}${mobileHidden ? " column--mobile-hidden" : ""}`}
      style={{ "--col-color": column.color }}
      onDragOver={(e) => { e.preventDefault(); onDragOverCol(); }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) onDragLeaveCol(); }}
      onDrop={(e) => { e.preventDefault(); onDropCol(); }}
    >
      <div className="column-header">
        <div className="column-title-row">
          <span className="col-dot" style={{ background: column.color }} />
          <h2 className="column-title">{column.title}</h2>
          <span className="task-count">
            {isFiltering && tasks.length !== allTaskCount
              ? <><span className="count-filtered">{tasks.length}</span><span className="count-sep">/</span>{allTaskCount}</>
              : tasks.length}
          </span>
        </div>
        <div className="col-accent" style={{ background: column.color }} />
      </div>

      <div className="task-list">
        {tasks.length === 0 && (
          <div className={`empty-state${isDragOver ? " empty-state--active" : ""}`}>
            <span>{isDragOver ? "Drop here" : isFiltering ? "No matching tasks" : "No tasks yet"}</span>
          </div>
        )}
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            color={column.color}
            canMoveLeft={colIndex > 0}
            canMoveRight={colIndex < columns.length - 1}
            onMoveLeft={() => handleMoveTask(task, -1)}
            onMoveRight={() => handleMoveTask(task, 1)}
            onEdit={() => onEditTask(task)}
            onDelete={() => onDeleteTask(task.id)}
            onDragStart={() => { dragRef.current = { taskId: task.id, fromCol: column.id }; }}
          />
        ))}
      </div>

      <div className="column-footer">
        {isTodo && (
          <button className="add-task-btn" onClick={onAddTask} style={{ "--hover-color": column.color }}>
            + Add a task
          </button>
        )}
      </div>
    </div>
  );
}

import { useState, useEffect, useRef } from "react";
import { initialColumns, initialTasks, COLUMN_COLORS } from "../constants/columns";
import { loadFromStorage, generateTaskId, generateColumnId, getTodayString } from "../utils/helpers";

export function useTasks() {
  const [columns, setColumns] = useState(() => loadFromStorage("flowboard_columns", initialColumns));
  const [tasks,   setTasks]   = useState(() => loadFromStorage("flowboard_tasks",   initialTasks));
  const [dragOver, setDragOver] = useState(null);
  const dragRef = useRef({ taskId: null, fromCol: null });

  // Persist to localStorage
  useEffect(() => { localStorage.setItem("flowboard_columns", JSON.stringify(columns)); }, [columns]);
  useEffect(() => { localStorage.setItem("flowboard_tasks",   JSON.stringify(tasks));   }, [tasks]);

  // ── Columns ──────────────────────────────────────────────────
  const addColumn = (title) => {
    const id    = generateColumnId(title);
    const color = COLUMN_COLORS[columns.length % COLUMN_COLORS.length];
    setColumns((prev) => [...prev, { id, title: title.trim(), color }]);
    setTasks((prev)   => ({ ...prev, [id]: [] }));
  };

  // ── Tasks ─────────────────────────────────────────────────────
  const createTask = (title, description, priority) => {
    const task = {
      id:          generateTaskId(),
      title,
      description,
      priority:    priority || "medium",
      createdAt:   getTodayString(),
    };
    setTasks((prev) => ({ ...prev, todo: [...(prev.todo || []), task] }));
  };

  const editTask = (taskId, colId, newTitle, newDescription, newPriority) => {
    setTasks((prev) => ({
      ...prev,
      [colId]: prev[colId].map((t) =>
        t.id === taskId
          ? { ...t, title: newTitle, description: newDescription, priority: newPriority }
          : t
      ),
    }));
  };

  const deleteTask = (taskId, colId) => {
    setTasks((prev) => ({
      ...prev,
      [colId]: prev[colId].filter((t) => t.id !== taskId),
    }));
  };

  const moveTask = (task, fromColId, direction) => {
    const colIndex   = columns.findIndex((c) => c.id === fromColId);
    const targetIndex = colIndex + direction;
    if (targetIndex < 0 || targetIndex >= columns.length) return;
    const targetId = columns[targetIndex].id;
    setTasks((prev) => ({
      ...prev,
      [fromColId]: (prev[fromColId] || []).filter((t) => t.id !== task.id),
      [targetId]:  [...(prev[targetId]  || []), task],
    }));
  };

  // ── Drag & drop ───────────────────────────────────────────────
  const handleDrop = (toColId) => {
    const { taskId, fromCol } = dragRef.current;
    if (!taskId || fromCol === toColId) { setDragOver(null); return; }
    setTasks((prev) => {
      const task = (prev[fromCol] || []).find((t) => t.id === taskId);
      if (!task) return prev;
      return {
        ...prev,
        [fromCol]: prev[fromCol].filter((t) => t.id !== taskId),
        [toColId]: [...(prev[toColId] || []), task],
      };
    });
    dragRef.current = { taskId: null, fromCol: null };
    setDragOver(null);
  };

  return {
    columns, tasks, setTasks,
    dragOver, setDragOver, dragRef,
    addColumn, createTask, editTask, deleteTask, moveTask, handleDrop,
  };
}

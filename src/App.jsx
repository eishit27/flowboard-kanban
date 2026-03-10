import { useState, useEffect } from "react";
import Header     from "./components/Header";
import Board      from "./components/Board";
import TaskModal  from "./components/TaskModal";
import EditModal  from "./components/EditModal";
import { useTasks } from "./hooks/useTasks";
import "./styles/index.css";

export default function App() {
  const {
    columns, tasks, setTasks,
    dragOver, setDragOver, dragRef,
    addColumn, createTask, editTask, deleteTask, handleDrop,
  } = useTasks();

  const [showTaskModal,  setShowTaskModal]  = useState(false);
  const [editingTask,    setEditingTask]    = useState(null); // { task, colId }
  const [activeColIndex, setActiveColIndex] = useState(0);
  const [searchQuery,    setSearchQuery]    = useState("");
  const [filterPriority, setFilterPriority] = useState("all");

  // Fix viewport on mobile
  useEffect(() => {
    let meta = document.querySelector('meta[name="viewport"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "viewport";
      document.head.appendChild(meta);
    }
    meta.content = "width=device-width, initial-scale=1, maximum-scale=1";
  }, []);

  const filterTasks = (taskList) =>
    taskList.filter((t) => {
      const matchesSearch =
        !searchQuery.trim() ||
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.description || "").toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPriority = filterPriority === "all" || t.priority === filterPriority;
      return matchesSearch && matchesPriority;
    });

  const isFiltering   = searchQuery.trim() !== "" || filterPriority !== "all";
  const totalAll      = columns.reduce((s, c) => s + (tasks[c.id] || []).length, 0);
  const totalVisible  = columns.reduce((s, c) => s + filterTasks(tasks[c.id] || []).length, 0);

  return (
    <div className="app">
      <Header
        columns={columns}
        tasks={tasks}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filterPriority={filterPriority}
        setFilterPriority={setFilterPriority}
        isFiltering={isFiltering}
        totalVisible={totalVisible}
        totalAll={totalAll}
        onNewTask={() => setShowTaskModal(true)}
      />

      <Board
        columns={columns}
        tasks={tasks}
        setTasks={setTasks}
        dragOver={dragOver}
        setDragOver={setDragOver}
        dragRef={dragRef}
        handleDrop={handleDrop}
        addColumn={addColumn}
        onEditTask={(task, colId) => setEditingTask({ task, colId })}
        onDeleteTask={deleteTask}
        onAddTask={() => setShowTaskModal(true)}
        activeColIndex={activeColIndex}
        setActiveColIndex={setActiveColIndex}
        filterTasks={filterTasks}
        isFiltering={isFiltering}
      />

      {showTaskModal && (
        <TaskModal
          onClose={() => setShowTaskModal(false)}
          onCreate={(title, desc, priority) => {
            createTask(title, desc, priority);
            setShowTaskModal(false);
          }}
        />
      )}

      {editingTask && (
        <EditModal
          task={editingTask.task}
          colId={editingTask.colId}
          onClose={() => setEditingTask(null)}
          onSave={(taskId, colId, title, desc, priority) => {
            editTask(taskId, colId, title, desc, priority);
            setEditingTask(null);
          }}
          onDelete={(taskId) => {
            deleteTask(taskId, editingTask.colId);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
}

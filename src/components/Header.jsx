import Clock from "./Clock";
import QuoteBar from "./QuoteBar";
import { PRIORITIES } from "../constants/priorities";

export default function Header({
  columns, tasks,
  searchQuery, setSearchQuery,
  filterPriority, setFilterPriority,
  isFiltering, totalVisible, totalAll,
  onNewTask,
}) {
  const total = columns.reduce((s, c) => s + (tasks[c.id] || []).length, 0);
  const done  = (tasks["done"] || []).length;
  const pct   = total ? Math.round((done / total) * 100) : 0;

  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <span className="logo-icon">⬡</span>
          <span className="logo-text">FlowBoard</span>
        </div>
        <p className="tagline">Your tasks. Your flow.</p>

        <div className="header-stats">
          <div className="stat-chip">
            <span className="stat-num">{total}</span>
            <span className="stat-lbl">Total</span>
          </div>
          <div className="stat-chip">
            <span className="stat-num" style={{ color: "#10B981" }}>{done}</span>
            <span className="stat-lbl">Done</span>
          </div>
          <div className="progress-wrap" title={`${pct}% complete`}>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: pct + "%" }} />
            </div>
            <span className="progress-pct">{pct}%</span>
          </div>
        </div>

        <Clock />

        <button className="new-task-btn" onClick={onNewTask}>
          <span className="plus">+</span> New Task
        </button>
      </div>

      <div className="quote-bar">
        <QuoteBar />
      </div>

      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon">⌕</span>
          <input
            className="search-input"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery("")}>✕</button>
          )}
        </div>

        <div className="filter-pills">
          <span className="filter-label">Priority:</span>
          <button
            className={`filter-pill${filterPriority === "all" ? " filter-pill--active" : ""}`}
            onClick={() => setFilterPriority("all")}
          >All</button>
          {PRIORITIES.map((p) => (
            <button
              key={p.id}
              className={`filter-pill${filterPriority === p.id ? " filter-pill--active" : ""}`}
              style={{ "--fp-color": p.color, "--fp-bg": p.bg }}
              onClick={() => setFilterPriority(filterPriority === p.id ? "all" : p.id)}
            >
              <span className="p-dot" style={{ background: p.color }} />{p.label}
            </button>
          ))}
        </div>

        {isFiltering && (
          <div className="filter-results">
            {totalVisible} of {totalAll} task{totalAll !== 1 ? "s" : ""}
            <button
              className="clear-filters"
              onClick={() => { setSearchQuery(""); setFilterPriority("all"); }}
            >Clear</button>
          </div>
        )}
      </div>
    </header>
  );
}

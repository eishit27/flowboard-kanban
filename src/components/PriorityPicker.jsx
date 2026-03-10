import { PRIORITIES } from "../constants/priorities";

export default function PriorityPicker({ value, onChange }) {
  return (
    <div className="priority-picker">
      {PRIORITIES.map((p) => (
        <button
          key={p.id}
          type="button"
          className={`priority-opt${value === p.id ? " priority-opt--active" : ""}`}
          style={{ "--p-color": p.color, "--p-bg": p.bg }}
          onClick={() => onChange(p.id)}
        >
          <span className="p-dot" style={{ background: p.color }} />
          {p.label}
        </button>
      ))}
    </div>
  );
}

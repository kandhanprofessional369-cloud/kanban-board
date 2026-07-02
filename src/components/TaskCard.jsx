import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { Tag, Calendar, GripVertical } from "lucide-react";

const PRIORITIES = {
  low: { label: "Low", classes: "bg-slate-100 text-slate-600 border-slate-200" },
  medium: { label: "Medium", classes: "bg-amber-100 text-amber-700 border-amber-200" },
  high: { label: "High", classes: "bg-rose-100 text-rose-700 border-rose-200" },
};

function priorityBarColor(priority) {
  if (priority === "high") return "bg-rose-400";
  if (priority === "low") return "bg-slate-300";
  return "bg-amber-400";
}

export default function TaskCard({ task, onOpen }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 50,
      }
    : undefined;

  const priority = PRIORITIES[task.priority] || PRIORITIES.medium;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all overflow-hidden ${
        isDragging ? "opacity-40" : "opacity-100"
      }`}
    >
      <div className="flex">
        <div className={`w-1.5 shrink-0 ${priorityBarColor(task.priority)}`} />
        <div
          className="p-3 flex-1 min-w-0 cursor-pointer"
          onClick={() => onOpen(task)}
        >
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-medium text-slate-800 text-sm leading-snug break-words">
              {task.title}
            </h4>
            {/* Drag handle: separate from the click-to-open area */}
            <button
              {...attributes}
              {...listeners}
              onClick={(e) => e.stopPropagation()}
              className="text-slate-300 hover:text-slate-500 shrink-0 cursor-grab active:cursor-grabbing"
              aria-label="Drag to move task"
            >
              <GripVertical size={14} />
            </button>
          </div>
          {task.description && (
            <p className="text-xs text-slate-500 mt-1 line-clamp-2 break-words">
              {task.description}
            </p>
          )}
          <div className="flex items-center flex-wrap gap-1.5 mt-2.5">
            <span
              className={`text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded border ${priority.classes}`}
            >
              {priority.label}
            </span>
            {task.tags?.map((tag) => (
              <span
                key={tag}
                className="text-[11px] px-2 py-0.5 rounded bg-indigo-50 text-indigo-600 flex items-center gap-1"
              >
                <Tag size={10} /> {tag}
              </span>
            ))}
            {task.deadline && (
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 flex items-center gap-1">
                <Calendar size={10} /> {task.deadline}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

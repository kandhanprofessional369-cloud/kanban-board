import React from "react";
import { useDroppable } from "@dnd-kit/core";
import { Plus } from "lucide-react";
import TaskCard from "./TaskCard.jsx";

const DOT_COLORS = {
  slate: "bg-slate-400",
  amber: "bg-amber-400",
  emerald: "bg-emerald-400",
};

export default function Column({ column, tasks, onOpen, onAddClick }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col rounded-xl border transition-colors min-w-[260px] flex-1 ${
        isOver ? "bg-indigo-50/60 border-indigo-300" : "bg-slate-50 border-slate-200"
      }`}
    >
      <div className="flex items-center justify-between px-3 py-3">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${DOT_COLORS[column.accent]}`} />
          <h3 className="font-semibold text-sm text-slate-700">{column.label}</h3>
          <span className="text-xs text-slate-400 font-mono">{tasks.length}</span>
        </div>
        <button
          onClick={() => onAddClick(column.id)}
          className="text-slate-400 hover:text-indigo-600 hover:bg-white rounded p-1 transition-colors"
          aria-label={`Add task to ${column.label}`}
        >
          <Plus size={16} />
        </button>
      </div>
      <div className="flex flex-col gap-2 px-3 pb-3 min-h-[80px]">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onOpen={onOpen} />
        ))}
        {tasks.length === 0 && (
          <div className="text-xs text-slate-400 text-center py-6 border border-dashed border-slate-200 rounded-lg">
            Drop a task here
          </div>
        )}
      </div>
    </div>
  );
}

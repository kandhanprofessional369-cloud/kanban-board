import React, { useState } from "react";
import { X, Trash2, Pencil, Tag, Calendar } from "lucide-react";
import { useTasks, COLUMNS } from "../context/TaskContext.jsx";
import TaskForm from "./TaskForm.jsx";

export function Modal({ children, onClose, title }) {
  return (
    <div
      className="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl shadow-xl w-full max-w-md p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

const PRIORITIES = {
  low: { label: "Low", classes: "bg-slate-100 text-slate-600 border-slate-200" },
  medium: { label: "Medium", classes: "bg-amber-100 text-amber-700 border-amber-200" },
  high: { label: "High", classes: "bg-rose-100 text-rose-700 border-rose-200" },
};

export default function TaskDetailModal({ task, onClose }) {
  const { updateTask, deleteTask } = useTasks();
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const priority = PRIORITIES[task.priority] || PRIORITIES.medium;

  if (confirmDelete) {
    return (
      <Modal title="Delete task?" onClose={onClose}>
        <p className="text-sm text-slate-500 mb-4">
          "{task.title}" will be removed permanently. This can't be undone.
        </p>
        <div className="flex justify-end gap-2">
          <button
            onClick={() => setConfirmDelete(false)}
            className="px-3 py-1.5 text-sm rounded-lg text-slate-500 hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              deleteTask(task.id);
              onClose();
            }}
            className="px-3 py-1.5 text-sm rounded-lg bg-rose-600 text-white hover:bg-rose-700 flex items-center gap-1.5"
          >
            <Trash2 size={14} /> Delete
          </button>
        </div>
      </Modal>
    );
  }

  if (editing) {
    return (
      <Modal title="Edit task" onClose={onClose}>
        <TaskForm
          initial={task}
          showStatus
          onCancel={() => setEditing(false)}
          onSave={(updated) => {
            updateTask(updated);
            setEditing(false);
          }}
        />
      </Modal>
    );
  }

  return (
    <Modal title="Task details" onClose={onClose}>
      <div className="flex flex-col gap-3">
        <h4 className="font-medium text-slate-800">{task.title}</h4>
        <p className="text-sm text-slate-500 whitespace-pre-wrap">
          {task.description || "No description yet."}
        </p>
        <div className="flex flex-wrap gap-1.5">
          <span className={`text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded border ${priority.classes}`}>
            {priority.label}
          </span>
          {task.tags?.map((tag) => (
            <span key={tag} className="text-[11px] px-2 py-0.5 rounded bg-indigo-50 text-indigo-600 flex items-center gap-1">
              <Tag size={10} /> {tag}
            </span>
          ))}
          {task.deadline && (
            <span className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 flex items-center gap-1">
              <Calendar size={10} /> {task.deadline}
            </span>
          )}
        </div>
        <div className="text-xs text-slate-400 font-mono uppercase mt-1">
          Status: {COLUMNS.find((c) => c.id === task.status)?.label}
        </div>
        <div className="flex justify-end gap-2 mt-2">
          <button
            onClick={() => setConfirmDelete(true)}
            className="px-3 py-1.5 text-sm rounded-lg text-rose-600 hover:bg-rose-50 flex items-center gap-1.5"
          >
            <Trash2 size={14} /> Delete
          </button>
          <button
            onClick={() => setEditing(true)}
            className="px-3 py-1.5 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 flex items-center gap-1.5"
          >
            <Pencil size={14} /> Edit
          </button>
        </div>
      </div>
    </Modal>
  );
}

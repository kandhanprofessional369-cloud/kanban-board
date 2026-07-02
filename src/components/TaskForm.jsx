import React, { useState } from "react";
import { Check } from "lucide-react";
import { COLUMNS } from "../context/TaskContext.jsx";

export default function TaskForm({ initial, onSave, onCancel, showStatus }) {
  const [title, setTitle] = useState(initial.title || "");
  const [description, setDescription] = useState(initial.description || "");
  const [status, setStatus] = useState(initial.status || "todo");
  const [priority, setPriority] = useState(initial.priority || "medium");
  const [tags, setTags] = useState((initial.tags || []).join(", "));
  const [deadline, setDeadline] = useState(initial.deadline || "");

  const submit = () => {
    if (!title.trim()) return;
    onSave({
      ...initial,
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      deadline,
    });
  };

  return (
    <div className="flex flex-col gap-3">
      <div>
        <label className="text-xs font-medium text-slate-500">Title</label>
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task name"
          className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400"
        />
      </div>
      <div>
        <label className="text-xs font-medium text-slate-500">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What needs to happen?"
          rows={3}
          className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 resize-none"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {showStatus && (
          <div>
            <label className="text-xs font-medium text-slate-500">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
            >
              {COLUMNS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        )}
        <div>
          <label className="text-xs font-medium text-slate-500">Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-slate-500">Tags (comma separated)</label>
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="design, api"
            className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-500">Deadline</label>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
          />
        </div>
      </div>
      <div className="flex justify-end gap-2 mt-2">
        <button
          onClick={onCancel}
          className="px-3 py-1.5 text-sm rounded-lg text-slate-500 hover:bg-slate-100"
        >
          Cancel
        </button>
        <button
          onClick={submit}
          className="px-3 py-1.5 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 flex items-center gap-1.5"
        >
          <Check size={14} /> Save
        </button>
      </div>
    </div>
  );
}

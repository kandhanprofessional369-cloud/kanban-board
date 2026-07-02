import React, { createContext, useContext, useEffect, useReducer } from "react";

export const COLUMNS = [
  { id: "todo", label: "To Do", accent: "slate" },
  { id: "in-progress", label: "In Progress", accent: "amber" },
  { id: "done", label: "Done", accent: "emerald" },
];

const STORAGE_KEY = "kanban-tasks";

const seedTasks = [
  {
    id: "1",
    title: "Design column layout",
    description: "Sketch the three-column grid and responsive breakpoints.",
    status: "todo",
    priority: "medium",
    tags: ["design"],
    deadline: "",
  },
];

function loadInitialTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to read tasks from localStorage", err);
  }
  return seedTasks;
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, action.task];
    case "UPDATE":
      return state.map((t) => (t.id === action.task.id ? action.task : t));
    case "DELETE":
      return state.filter((t) => t.id !== action.id);
    case "MOVE":
      return state.map((t) =>
        t.id === action.id ? { ...t, status: action.status } : t
      );
    default:
      return state;
  }
}

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(reducer, undefined, loadInitialTasks);

  // Persist to localStorage on every change so a page refresh keeps state.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.error("Failed to save tasks to localStorage", err);
    }
  }, [tasks]);

  const addTask = (task) => dispatch({ type: "ADD", task: { ...task, id: Date.now().toString() } });
  const updateTask = (task) => dispatch({ type: "UPDATE", task });
  const deleteTask = (id) => dispatch({ type: "DELETE", id });
  const moveTask = (id, status) => dispatch({ type: "MOVE", id, status });

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask, moveTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used inside a TaskProvider");
  return ctx;
}

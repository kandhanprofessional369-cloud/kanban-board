import React, { useState } from "react";
import { DndContext, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { useTasks, COLUMNS } from "../context/TaskContext.jsx";
import Column from "./Column.jsx";
import TaskDetailModal from "./TaskModal.jsx";
import { Modal } from "./TaskModal.jsx";
import TaskForm from "./TaskForm.jsx";

export default function Board() {
  const { tasks, addTask, moveTask } = useTasks();
  const [openTaskId, setOpenTaskId] = useState(null);
  const [creatingFor, setCreatingFor] = useState(null);

  // Require a small drag distance before a drag starts, so clicks to open
  // the modal still register as clicks instead of accidental drags.
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      moveTask(active.id, over.id);
    }
  };

  const openTask = tasks.find((t) => t.id === openTaskId);

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6">
      <div className="mb-5">
        <h1 className="text-xl font-semibold text-slate-800">Kanban board</h1>
        <p className="text-sm text-slate-400">
          Drag cards between columns, or click one to see full details.
        </p>
      </div>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="flex flex-col md:flex-row gap-4">
          {COLUMNS.map((col) => (
            <Column
              key={col.id}
              column={col}
              tasks={tasks.filter((t) => t.status === col.id)}
              onOpen={(task) => setOpenTaskId(task.id)}
              onAddClick={setCreatingFor}
            />
          ))}
        </div>
      </DndContext>

      {openTask && (
        <TaskDetailModal task={openTask} onClose={() => setOpenTaskId(null)} />
      )}

      {creatingFor && (
        <Modal title="New task" onClose={() => setCreatingFor(null)}>
          <TaskForm
            initial={{ status: creatingFor, priority: "medium" }}
            showStatus
            onCancel={() => setCreatingFor(null)}
            onSave={(task) => {
              addTask(task);
              setCreatingFor(null);
            }}
          />
        </Modal>
      )}
    </div>
  );
}

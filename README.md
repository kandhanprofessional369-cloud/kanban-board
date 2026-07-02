# Kanban Board

A React + TailwindCSS Kanban task board with drag-and-drop (dnd-kit),
global state via the Context API, and persistence to `localStorage`.
No backend or API calls — everything lives in the browser.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  context/
    TaskContext.jsx   # useReducer + Context API + localStorage sync
  components/
    Board.jsx          # DndContext, top-level layout
    Column.jsx          # droppable column (useDroppable)
    TaskCard.jsx        # draggable card (useDraggable)
    TaskForm.jsx         # shared create/edit form
    TaskModal.jsx        # modal shell + task detail/edit/delete view
  App.jsx
  main.jsx
  index.css
```

## How the pieces fit together

- **TaskContext** holds the single source of truth: an array of tasks in
  a `useReducer`. Every dispatch (`ADD` / `UPDATE` / `DELETE` / `MOVE`)
  triggers a `useEffect` that writes the whole array to `localStorage`,
  and on first load the reducer's initializer reads it back out.
- **Board** wraps the three columns in dnd-kit's `DndContext`. On
  `onDragEnd` it calls `moveTask(taskId, columnId)`, which just updates
  that task's `status` field — the columns re-render because they filter
  `tasks` by `status`.
- **Column** is a drop target (`useDroppable`) keyed by its column id
  (`todo` / `in-progress` / `done`).
- **TaskCard** is a drag source (`useDraggable`) keyed by the task id.
  A dedicated grip handle takes the drag listeners so clicking the rest
  of the card still opens the details modal instead of starting a drag.
- **TaskModal** shows full task details, and switches into an inline
  edit form (reusing `TaskForm`) or a delete-confirmation view.

## Extending it

- Add a `dueSoon` computed flag and highlight cards past their deadline.
- Add column-level task limits (WIP limits) by checking column length
  before allowing a drop.
- Swap the single `localStorage` array for per-board storage if you want
  multiple boards.

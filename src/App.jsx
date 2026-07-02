import React from "react";
import { TaskProvider } from "./context/TaskContext.jsx";
import Board from "./components/Board.jsx";

export default function App() {
  return (
    <TaskProvider>
      <Board />
    </TaskProvider>
  );
}

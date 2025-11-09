import "./App.css";
import { useState } from "react";
import { v1 } from "uuid";
import { TodolistItem } from "./TodolistItem";

export type Task = {
  id: string;
  title: string;
  isDone: boolean;
};

export type FilterValues = "all" | "active" | "completed";

// Главный компонент приложения: управляет задачами и выбранным фильтром списка
export const App = () => {
  // Храним текущий выбранный фильтр: все задачи, активные или завершенные
  const [filter, setFilter] = useState<FilterValues>("all");

  // Базовый список задач с начальными значениями
  const [tasks, setTasks] = useState<Task[]>([
    { id: v1(), title: "HTML&CSS", isDone: true },
    { id: v1(), title: "JS", isDone: true },
    { id: v1(), title: "ReactJS", isDone: false },
  ]);

  // Удаляет задачу с указанным идентификатором из списка
  const deleteTask = (taskId: string) => {
    const filteredTasks = tasks.filter((task) => {
      return task.id !== taskId;
    });
    setTasks(filteredTasks);
  };

  // Обновляет текущий фильтр отображения задач
  const changeFilter = (filter: FilterValues) => {
    setFilter(filter);
  };

  // Изменяет статус выполнения задачи по идентификатору
  const HandelIsDone = (id: string, cheked: boolean) => {
    const newTasks = tasks.map((t) => {
      if (id === t.id) return { ...t, isDone: cheked };
      return t;
    });
    setTasks(newTasks);
  };

  let filteredTasks = tasks;
  if (filter === "active") {
    filteredTasks = tasks.filter((task) => !task.isDone);
  }
  if (filter === "completed") {
    filteredTasks = tasks.filter((task) => task.isDone);
  }

  // Создает новую задачу с переданным названием и добавляет ее в список
  const createTask = (title: string) => {
    const newTask = { id: v1(), title, isDone: false };
    const newTasks = [newTask, ...tasks];
    setTasks(newTasks);
  };

  return (
    <div className="app">
      {/* Передаем в компонент список задач и обработчики для управления ими */}
      <TodolistItem
        title="What to learn"
        tasks={filteredTasks}
        deleteTask={deleteTask}
        changeFilter={changeFilter}
        createTask={createTask}
        handleIsDoneTask={HandelIsDone}
      />
    </div>
  );
};

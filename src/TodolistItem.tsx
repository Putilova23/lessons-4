import { type ChangeEvent, type KeyboardEvent, useState } from "react";
import type { FilterValues, Task } from "./App";
import { Button } from "./Button";

type Props = {
  title: string;
  tasks: Task[];
  deleteTask: (taskId: string) => void;
  changeFilter: (filter: FilterValues) => void;
  createTask: (title: string) => void;
  handleIsDoneTask: (taskId: string, checked: boolean) => void;
};

// Компонент списка задач: отображает задачи и предоставляет элементы управления
export const TodolistItem = ({
  title,
  tasks,
  deleteTask,
  changeFilter,
  createTask,
  handleIsDoneTask,
}: Props) => {
  // Локальное состояние для ввода названия новой задачи
  const [taskTitle, setTaskTitle] = useState("");

  // Создает задачу, используя текущее значение инпута, и очищает поле
  const createTaskHandler = () => {
    createTask(taskTitle);
    setTaskTitle("");
  };

  // Обновляет значение инпута по мере ввода текста
  const changeTaskTitleHandler = (event: ChangeEvent<HTMLInputElement>) => {
    setTaskTitle(event.currentTarget.value);
  };

  // При нажатии Enter создает новую задачу
  // event: KeyboardEvent<HTMLInputElement> позволяет определить нажатую клавишу и состояние инпута
  const createTaskOnEnterHandler = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      createTaskHandler();
    }
  };

  return (
    <div>
      {/* Заголовок списка отображает название конкретного тудулиста */}
      <h3>{title}</h3>
      <div>
        {/* Поле ввода новой задачи и обработчики создания */}
        <input
          value={taskTitle}
          onChange={changeTaskTitleHandler}
          onKeyDown={createTaskOnEnterHandler}
        />
        {/* Кнопка добавления задачи */}
        <Button title={"+"} onClick={createTaskHandler} />
      </div>
      {tasks.length === 0 ? (
        // Сообщение при отсутствии задач
        <p>Тасок нет</p>
      ) : (
        // Список задач, если массив не пуст
        <ul>
          {tasks.map((task) => {
            // Удаляет конкретную задачу по ее идентификатору
            const deleteTaskHandler = () => {
              deleteTask(task.id);
            };

            return (
              <li key={task.id}>
                {/* Изменяем флаг выполнения задачи при переключении чекбокса */}
                <input
                  type="checkbox"
                  checked={task.isDone}
                  /* e: ChangeEvent<HTMLInputElement> содержит новое состояние чекбокса */
                  onChange={(e) => handleIsDoneTask(task.id, e.target.checked)}
                />
                {/* Показываем название задачи */}
                <span>{task.title}</span>
                {/* Кнопка удаления задачи */}
                <Button title={"x"} onClick={deleteTaskHandler} />
              </li>
            );
          })}
        </ul>
      )}
      <div>
        <Button title={"All"} onClick={() => changeFilter("all")} />
        <Button title={"Active"} onClick={() => changeFilter("active")} />
        <Button title={"Completed"} onClick={() => changeFilter("completed")} />
      </div>
    </div>
  );
};

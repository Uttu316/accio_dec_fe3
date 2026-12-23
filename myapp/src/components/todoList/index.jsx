import TasksList from "./tasksList";
import TodoForm from "./todoForm";
import { useState } from "react";
import styles from "./todoList.module.css";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  return (
    <div className={styles.wrapper}>
      <TodoForm setTodos={setTodos} />
      <TasksList todos={todos} />
    </div>
  );
};

export default TodoList;

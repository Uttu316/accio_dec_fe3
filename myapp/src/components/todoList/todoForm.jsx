import { useState } from "react";
import styles from "./todoList.module.css";

const TodoForm = ({ setTodos }) => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const onName = (e) => {
    const value = e.target.value;
    setName(value);
  };
  const onMessage = (e) => {
    const value = e.target.value;
    setMessage(value);
  };
  const onSave = (e) => {
    e.preventDefault();

    const task = {
      name,
      message,
      id: Date.now(),
    };
    setTodos((curr) => [...curr, task]); // returning a new array,
    //  copying  current tasks and appending a new taks

    setName("");
    setMessage("");
  };
  return (
    <form className={styles.form}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="username">
          Name
        </label>
        <input
          className={styles.input}
          value={name}
          name="username"
          id="username"
          onChange={onName}
        />
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="message">
          Message
        </label>
        <textarea
          className={styles.textarea}
          value={message}
          name="message"
          id="message"
          onChange={onMessage}
        ></textarea>
      </div>
      <button className={styles.button} onClick={onSave}>
        Save
      </button>
    </form>
  );
};

export default TodoForm;

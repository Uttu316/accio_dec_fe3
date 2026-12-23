import styles from "./todoList.module.css";

const TasksList = ({ todos }) => {
  return (
    <div className={styles.tasks}>
      {todos.map((item) => (
        <div className={styles.task} key={item.id}>
          <p className={styles.taskName}>{item.name}</p>
          <p className={styles.taskMessage}>{item.message}</p>
        </div>
      ))}
    </div>
  );
};

export default TasksList;

import { useState } from "react";
import styles from "./counter.module.css";

const Counter = () => {
  const [x, setX] = useState(0); // ctreate a state

  const onAdd = () => {
    setX(x + 1); // update the state
    setX(x + 1);
    setX(x + 1);
    setX(x + 1);
    setX(x + 1); // states are batched together

    console.log("Add", x);
    //on state update the component will re render
  };
  const onMinus = () => {
    setX((currX) => currX - 1); // access current state value from react memory
    setX((currX) => currX - 1);
    setX((currX) => currX - 1);
    setX((currX) => currX - 1); // state operation is asynchronous

    console.log("Minus", x);
  };

  return (
    <div className={styles.counter}>
      <h1 className={styles.title}>Counter</h1>
      <h2 className={styles.value}>{x}</h2>
      <div className={styles.actions}>
        <button className={styles.button} onClick={onAdd}>
          Add
        </button>
        <button
          className={`${styles.button} ${styles.minus}`}
          onClick={onMinus}
        >
          Minus
        </button>
      </div>
    </div>
  );
};
export default Counter;

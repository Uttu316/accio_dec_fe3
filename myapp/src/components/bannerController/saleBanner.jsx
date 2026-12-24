import { useEffect, useState } from "react";

const SaleBanner = () => {
  const { count, setCount } = useMyHook();
  useEffect(() => {
    console.log("Sale is updated", count);
    return () => {
      console.log("Sale count value", count);
    };
  }, [count]);

  return (
    <div>
      <h2>Sale is Live</h2>
      <button onClick={() => setCount(count + 5)}>
        Update Sale ${count}%off
      </button>
    </div>
  );
};
export default SaleBanner;

function useMyHook() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Sale Banner Mounted");

    return () => {
      //cleanup function
      console.log("Sale Banner unmounted");
    };
  }, []);

  return {
    count,
    setCount,
  };
}

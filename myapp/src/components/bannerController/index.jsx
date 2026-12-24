import { useState } from "react";
import SaleBanner from "./saleBanner";

const BannerController = () => {
  const [isVisible, setIsVisble] = useState(false);
  return (
    <div>
      <h2>Banner Controller</h2>
      <button onClick={() => setIsVisble(!isVisible)}>
        {isVisible ? "Hide" : "Show"} Banner
      </button>
      {isVisible && <SaleBanner />}
    </div>
  );
};

export default BannerController;

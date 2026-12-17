import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <h3>Welcome to React</h3>
        <ul>
          <ol>
            <li>Javascript</li>
            <li>HTML</li>
            <li>CSS</li>
          </ol>
        </ul>
      </div>
    </>
  );
}

export default App;

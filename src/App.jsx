import { useEffect, useState } from "react";
import styles from "./App.module.css";

function App({ message }) {
  const [screenWith, setScreenWith] = useState(window.innerWidth);

  useEffect(() => {
    console.log(message);

    const updateScreenWith = () => {
      setScreenWith(window.innerWidth);
    };

    window.addEventListener("resize", updateScreenWith);
    return () => {
      window.removeEventListener("resize", updateScreenWith);
    };
  }, []);

  return (
    <div className={styles.app}>
      {message}: {screenWith}
    </div>
  );
}

export default App;

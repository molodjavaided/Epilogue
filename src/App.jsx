import React from "react";
import styles from "./App.module.css";
import { UserWidget } from "./components/UserWidget";
import { HelloMessage } from "./components/HelloMessage";
import GoodByMessage from "./components/GoodByMessage";

function App() {
  return (
    <div className={styles.app}>
      {/* <UserWidget render={(user) => <HelloMessage user={user} />} /> */}
      {/* <UserWidget render={(user) => <GoodByMessage user={user} />} /> */}
      <UserWidget Message={HelloMessage} />
      <UserWidget Message={GoodByMessage} />
    </div>
  );
}

export default App;

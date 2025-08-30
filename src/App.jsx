import { useCallback, useMemo, useState } from "react";
import styles from "./App.module.css";
import { Field } from "./components/Field";

function App() {
  console.log("-----------App-----------");
  const [num, setNum] = useState(0);
  const [degree, setDegree] = useState(0);

  const onNumChange = useCallback(({ target }) => {
    setNum(Number(target.value));
  }, []);

  // const onNumChange = useMemo(() => {
  //   ({ target }) => {
  //     setNum(Number(target.value));
  //   };
  // }, []);

  const onDegreeChange = useCallback(({ target }) => {
    setDegree(Number(target.value));
  }, []);

  // const result = Math.pow(num, degree);

  const hardCalculatedNum = useMemo(
    () => new Array(20000000).fill(0).reduce((res, el) => res + el, num),
    [num]
  );

  const result = Math.pow(hardCalculatedNum, degree);

  return (
    <div className={styles.app}>
      <div className={styles.result}>
        {num} в степени {degree} = {result}
      </div>
      <Field name="num" label="Число" value={num} onChange={onNumChange} />
      <Field
        name="degree"
        label="Степень"
        value={degree}
        onChange={onDegreeChange}
      />
    </div>
  );
}

export default App;

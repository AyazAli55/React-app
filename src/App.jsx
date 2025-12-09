import styles from "./App.module.css";
import Display from "./components/display";
import ButtonCon from "./components/ButtonCon";
import { useState } from "react";

function App() {
  const [calValue, setcalValue] = useState("");
  const OnClickButton = (buttonText) => {
    if (buttonText === "c") {
      setcalValue("");
    } else if (buttonText === "=") {
      const result = eval(calValue);
      setcalValue(result);
    } else {
      const newDisplayValue = calValue + buttonText;
      setcalValue(newDisplayValue);
    }
  };

  return (
    <div className={styles.cal}>
      <Display displayValue={calValue}></Display>
      <ButtonCon onClickButton={OnClickButton}></ButtonCon>
    </div>
  );
}

export default App;

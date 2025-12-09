import styles from "./buttonCon.module.css";
const ButtonCon = ({ onClickButton }) => {
  let ButtonName = [
    "c",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "9",
    "0",
    "=",
    "00",
  ];
  return (
    <div className={styles.buttonCon}>
      {ButtonName.map((btn) => (
        <button
          key={btn}
          className={styles.button}
          onClick={() => onClickButton(btn)}
        >
          {btn}
        </button>
      ))}
    </div>
  );
};
export default ButtonCon;

import React, { useState } from "react";
import "./Calculator.css";

function calculate(a, b, operator) {
  const x = parseFloat(a);
  const y = parseFloat(b);
  switch (operator) {
    case "+":
      return x + y;
    case "-":
      return x - y;
    case "*":
      return x * y;
    case "/":
      return y === 0 ? "Error" : x / y;
    default:
      return y;
  }
}

function Calculator() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [overwrite, setOverwrite] = useState(true);

  function inputDigit(digit) {
    if (overwrite) {
      setDisplay(digit);
      setOverwrite(false);
    } else {
      setDisplay(display === "0" ? digit : display + digit);
    }
  }

  function inputDot() {
    if (overwrite) {
      setDisplay("0.");
      setOverwrite(false);
      return;
    }
    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  }

  function chooseOperator(nextOperator) {
    if (operator && !overwrite) {
      const result = calculate(previousValue, display, operator);
      if (result === "Error") {
        setDisplay("Error");
        setPreviousValue(null);
        setOperator(null);
        setOverwrite(true);
        return;
      }
      setPreviousValue(String(result));
      setDisplay(String(result));
    } else {
      setPreviousValue(display);
    }
    setOperator(nextOperator);
    setOverwrite(true);
  }

  function handleEquals() {
    if (!operator || previousValue === null) {
      return;
    }
    const result = calculate(previousValue, display, operator);
    setDisplay(String(result));
    setPreviousValue(null);
    setOperator(null);
    setOverwrite(true);
  }

  function handleClear() {
    setDisplay("0");
    setPreviousValue(null);
    setOperator(null);
    setOverwrite(true);
  }

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      <div className="buttons">
        <button className="btn function" style={{ gridArea: "clear" }} onClick={handleClear}>C</button>
        <button className="btn operator" style={{ gridArea: "div" }} onClick={() => chooseOperator("/")}>/</button>
        <button className="btn operator" style={{ gridArea: "mul" }} onClick={() => chooseOperator("*")}>*</button>
        <button className="btn operator" style={{ gridArea: "sub" }} onClick={() => chooseOperator("-")}>-</button>

        <button className="btn" style={{ gridArea: "n7" }} onClick={() => inputDigit("7")}>7</button>
        <button className="btn" style={{ gridArea: "n8" }} onClick={() => inputDigit("8")}>8</button>
        <button className="btn" style={{ gridArea: "n9" }} onClick={() => inputDigit("9")}>9</button>
        <button className="btn operator" style={{ gridArea: "add" }} onClick={() => chooseOperator("+")}>+</button>

        <button className="btn" style={{ gridArea: "n4" }} onClick={() => inputDigit("4")}>4</button>
        <button className="btn" style={{ gridArea: "n5" }} onClick={() => inputDigit("5")}>5</button>
        <button className="btn" style={{ gridArea: "n6" }} onClick={() => inputDigit("6")}>6</button>

        <button className="btn" style={{ gridArea: "n1" }} onClick={() => inputDigit("1")}>1</button>
        <button className="btn" style={{ gridArea: "n2" }} onClick={() => inputDigit("2")}>2</button>
        <button className="btn" style={{ gridArea: "n3" }} onClick={() => inputDigit("3")}>3</button>
        <button className="btn equals" style={{ gridArea: "eq" }} onClick={handleEquals}>=</button>

        <button className="btn" style={{ gridArea: "n0" }} onClick={() => inputDigit("0")}>0</button>
        <button className="btn" style={{ gridArea: "dot" }} onClick={inputDot}>.</button>
      </div>
    </div>
  );
}

export default Calculator;
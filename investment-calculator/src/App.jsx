import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import UserInput from "./components/UserInput";
import Result from "./components/Result";
import { calculateInvestmentResults } from "./util/investment.js";

function App() {
  const [annualData, setAnnualData] = useState([])
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 12,
  });
  const inputIsValid = userInput.duration >= 1

  function handleChange(e) {
    const { name, value } = e.target;
    setUserInput((prev) => ({
      ...prev,
      [name]: +value,
    }));
  }

  return (
    <div>
      <Header />
      <UserInput
        userInput={userInput}
        onChange={handleChange}
      />
      {inputIsValid && <Result input={userInput}/>}
      {!inputIsValid && <p className="center">Please enter duration value greater than zero</p>}

    </div>
  );
}

export default App;

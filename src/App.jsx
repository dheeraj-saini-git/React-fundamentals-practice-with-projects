import React, { useState } from "react";
import Header from "./components/Header";
import UserInput from "./components/UserInput";
import Result from "./components/Result";

function App() {
  const [userInput, setUserInput] = useState({
    initialValue: 0,
    annualInvestment: 0,
    expectedDuration: 0,
    duration: 0,
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setUserInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <div>
      <Header />
      <UserInput
        userInput={userInput}
        setUserInput={setUserInput}
        onChange={handleChange}
      />
      <Result />

    </div>
  );
}

export default App;

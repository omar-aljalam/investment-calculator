import { useState } from "react";
import UserInput from "./components/UserInput";
import Results from "./components/Results";

function App() {
  const [inputData, setInputData] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  const inputIsValid = inputData.duration >= 1;

  function handleChange(inputName, value) {
    setInputData((prevInputData) => ({
      ...prevInputData,
      [inputName]: +value,
    }));
  }

  return (
    <>
      <UserInput inputData={inputData} handleChange={handleChange}/>
      {!inputIsValid && <p className="center">Duration must be at least 1 year.</p>}
      {inputIsValid && <Results inputData={inputData} />}
    </>
  );
}

export default App;

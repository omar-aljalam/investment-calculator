import { useState } from "react";
import UserInput from "./components/UserInput";

function App() {
  const [inputData, setInputData] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  function handleChange(inputName, value) {
    setInputData((prevInputData) => ({
      ...prevInputData,
      [inputName]: value,
    }));
  }
  return (
    <>
      <UserInput inputData={inputData} handleChange={handleChange}/>
    </>
  );
}

export default App;

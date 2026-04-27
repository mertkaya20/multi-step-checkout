import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import Success from "./components/Success";

const App = () => {
  const [stepOneData, setStepOneData] = useState(null);
  const [isCompleted, setIsCompleted] = useState({
    stepone: false,
    steptwo: false,
  });
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <StepOne
              isCompleted={isCompleted}
              setIsCompleted={setIsCompleted}
              stepOneData={stepOneData}
              setStepOneData={setStepOneData}
            />
          }
        />
        <Route
          path="/steptwo"
          element={
            <StepTwo
              isCompleted={isCompleted}
              setIsCompleted={setIsCompleted}
            />
          }
        />
        <Route
          path="/success"
          element={<Success isCompleted={isCompleted} />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

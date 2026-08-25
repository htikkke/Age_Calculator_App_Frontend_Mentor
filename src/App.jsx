import { useState, createContext } from "react";
import InputContainer from "./InputContainer";
import ArrowContainer from "./ArrowContainer";
import ResultContainer from "./ResultContainer";

export const FormContext = createContext();

export default function App() {
  const [isSubmit, setIsSubmit] = useState(false);
  const [input, setInput] = useState({
    dayInput: "",
    monthInput: "",
    yearInput: "",
  });
  return (
    <FormContext.Provider value={{ isSubmit, setIsSubmit, input, setInput }}>
      <div
        id="main-container"
        className="w-full max-w-xl bg-white shadow-2xl rounded-2xl rounded-br-[130px] p-8"
      >
        <InputContainer />
        <ArrowContainer />
        <ResultContainer />
      </div>
    </FormContext.Provider>
  );
}

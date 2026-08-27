import { useState, createContext } from "react";
import InputContainer from "./InputContainer";
import ArrowContainer from "./ArrowContainer";
import ResultContainer from "./ResultContainer";

export const FormContext = createContext();

export const isValidDate = (date, month, year) => {
  const d = Number(date);
  const m = Number(month);
  const y = Number(year);
  const dateObj = new Date(y, m - 1, d);
  return (
    dateObj.getFullYear() === y &&
    dateObj.getMonth() === m - 1 &&
    dateObj.getDate() === d
  );
};

export const calculateAge = (day, month, year) => {
  const birthDate = new Date(Number(year), Number(month) - 1, Number(day));
  const today = new Date();

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months -= 1;
    const prevDays = new Date(today.getFullYear, today.getMonth, 0).getDate();
    days += prevDays;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { days, months, years };
};

export default function App() {
  const [isSubmit, setIsSubmit] = useState(false);
  const [input, setInput] = useState({
    dayInput: "",
    monthInput: "",
    yearInput: "",
  });
  return (
    <FormContext.Provider
      value={{
        isSubmit,
        setIsSubmit,
        input,
        setInput,
        isValidDate,
        calculateAge,
      }}
    >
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

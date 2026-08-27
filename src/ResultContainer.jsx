import { useContext } from "react";
import { FormContext } from "./App";

export default function ResultContainer() {
  const { input, isSubmit, isValidDate, calculateAge } =
    useContext(FormContext);

  const isFormValid =
    isSubmit &&
    input.dayInput !== "" &&
    input.monthInput !== "" &&
    input.yearInput !== "" &&
    Number(input.dayInput) >= 1 &&
    Number(input.dayInput) <= 31 &&
    Number(input.monthInput) >= 1 &&
    Number(input.monthInput) <= 12 &&
    Number(input.yearInput) > 0 &&
    Number(input.yearInput) <= 2026 &&
    isValidDate(input.dayInput, input.monthInput, input.yearInput);

  const age = isFormValid
    ? calculateAge(input.dayInput, input.monthInput, input.yearInput)
    : null;

  return (
    <div className="mt-10 flex flex-col gap-6">
      <p className="lowercase text-7xl text-black font-poppins-italic max-[500px]:text-5xl">
        <span className="text-purple-500 tracking-widest font-poppins-italic">
          {age ? age.years : "--"}
        </span>
        years
      </p>
      <p className="lowercase text-7xl font-extrabold text-black font-poppins-italic max-[500px]:text-5xl">
        <span className="text-purple-500 tracking-widest font-poppins-italic">
          {age ? age.months : "--"}
        </span>
        months
      </p>
      <p className="lowercase text-7xl font-extrabold text-black font-poppins-italic max-[500px]:text-5xl">
        <span className="text-purple-500 tracking-widest font-poppins-italic">
          {age ? age.days : "--"}
        </span>
        Days
      </p>
    </div>
  );
}

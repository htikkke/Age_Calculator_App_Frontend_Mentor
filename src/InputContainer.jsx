import { useContext } from "react";
import { FormContext } from "./App";

export default function InputContainer() {
  const { input, setInput, isSubmit } = useContext(FormContext);
  return (
    <div className="flex items-center justify-start gap-8">
      <div>
        <p
          className={`uppercase text-sm font-bold ${isSubmit && input.dayInput === "" ? "text-red-400" : "text-gray-500"} tracking-wide mb-1.5`}
        >
          Day
        </p>
        <input
          onChange={(e) =>
            setInput((prev) => ({ ...prev, dayInput: e.target.value }))
          }
          name="dayInput"
          value={input.dayInput}
          type="number"
          id="day"
          placeholder="DD"
          min="1"
          max="31"
          className={`border ${isSubmit && input.dayInput === "" ? "border-red-400" : "border-gray-500/30"} p-3 rounded-md text-black font-extrabold w-24
          hover:border-purple-500 cursor-pointer focus:border-purple-500 outline-none caret-purple-500`}
        />
        {isSubmit && input.dayInput === "" && (
          <p className="text-[10px] text-red-400 mt-2">
            This field is required
          </p>
        )}
      </div>
      <div>
        <p
          className={`uppercase text-sm font-bold ${isSubmit && input.monthInput === "" ? "text-red-400" : "text-gray-500"} tracking-wide mb-1.5`}
        >
          Month
        </p>
        <input
          onChange={(e) =>
            setInput((prev) => ({ ...prev, monthInput: e.target.value }))
          }
          name="monthInput"
          value={input.monthInput}
          type="number"
          id="month"
          placeholder="MM"
          min="1"
          max="12"
          className={`border ${isSubmit && input.monthInput === "" ? "border-red-400" : "border-gray-500/30"} p-3 rounded-md text-black font-extrabold w-24
          hover:border-purple-500 cursor-pointer focus:border-purple-500 outline-none caret-purple-500`}
        />
        {isSubmit && input.dayInput === "" && (
          <p className="text-[10px] text-red-400 mt-2">
            This field is required
          </p>
        )}
      </div>
      <div>
        <p
          className={`uppercase text-sm font-bold ${isSubmit && input.yearInput === "" ? "text-red-400" : "text-gray-500"} tracking-wide mb-1.5`}
        >
          Year
        </p>
        <input
          onChange={(e) =>
            setInput((prev) => ({ ...prev, yearInput: e.target.value }))
          }
          name="yearInput"
          value={input.yearInput}
          type="number"
          id="year"
          placeholder="YYYY"
          min="0"
          max="2026"
          className={`border ${isSubmit && input.yearInput === "" ? "border-red-400" : "border-gray-500/30"} p-3 rounded-md text-black font-extrabold w-24
          hover:border-purple-500 cursor-pointer focus:border-purple-500 outline-none caret-purple-500`}
        />
        {isSubmit && input.dayInput === "" && (
          <p className="text-[10px] text-red-400 mt-2">
            This field is required
          </p>
        )}
      </div>
    </div>
  );
}

import { useContext } from "react";
import { FormContext } from "./App";

const isValidDate = (date, month, year) => {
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

export default function InputContainer() {
  const { input, setInput, isSubmit } = useContext(FormContext);
  return (
    <div className="flex items-center justify-start gap-8 transition-all pb-6">
      {/* Day-Input */}
      <div className="relative">
        <p
          className={`uppercase text-sm font-bold ${
            (isSubmit && input.dayInput === "") ||
            (isSubmit &&
              input.dayInput !== "" &&
              (Number(input.dayInput) < 1 ||
                Number(input.dayInput) > 31 ||
                !isValidDate(
                  input.dayInput,
                  input.monthInput,
                  input.yearInput,
                )))
              ? "text-red-400"
              : "text-gray-500"
          } tracking-wide mb-1.5`}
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
          className={`border ${
            (isSubmit && input.dayInput === "") ||
            (isSubmit &&
              input.dayInput !== "" &&
              (Number(input.dayInput) < 1 ||
                Number(input.dayInput) > 31 ||
                !isValidDate(
                  input.dayInput,
                  input.monthInput,
                  input.yearInput,
                )))
              ? "border-red-400"
              : "border-gray-500/30"
          } p-3 rounded-md text-black font-extrabold w-28
          hover:border-purple-500 cursor-pointer focus:border-purple-500 outline-none caret-purple-500`}
        />
        {isSubmit && input.dayInput === "" && (
          <p className="absolute left-0 text-[10px] text-red-400 mt-2 italic font-thin">
            This field is required
          </p>
        )}
        {isSubmit &&
          input.dayInput !== "" &&
          (Number(input.dayInput) < 1 ||
            Number(input.dayInput) > 31 ||
            !isValidDate(
              input.dayInput,
              input.monthInput,
              input.yearInput,
            )) && (
            <p className="absolute left-0 text-[10px] text-red-400 mt-2 italic">
              Must be a valid day
            </p>
          )}
      </div>
      {/* Month-Input */}
      <div className="relative">
        <p
          className={`uppercase text-sm font-bold ${
            (isSubmit && input.monthInput === "") ||
            (isSubmit &&
              input.monthInput !== "" &&
              (input.monthInput < 1 || input.monthInput > 12)) ||
            (isSubmit &&
              input.dayInput !== "" &&
              input.monthInput !== "" &&
              input.yearInput !== "" &&
              !isValidDate(input.dayInput, input.monthInput, input.yearInput))
              ? "text-red-400"
              : "text-gray-500"
          } tracking-wide mb-1.5`}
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
          className={`border ${
            (isSubmit && input.monthInput === "") ||
            (isSubmit &&
              input.monthInput !== "" &&
              (input.monthInput < 1 || input.monthInput > 12)) ||
            (isSubmit &&
              input.dayInput !== "" &&
              input.monthInput !== "" &&
              input.yearInput !== "" &&
              !isValidDate(input.dayInput, input.monthInput, input.yearInput))
              ? "border-red-400"
              : "border-gray-500/30"
          } p-3 rounded-md text-black font-extrabold w-28
          hover:border-purple-500 cursor-pointer focus:border-purple-500 outline-none caret-purple-500`}
        />
        {isSubmit && input.monthInput === "" && (
          <p className="absolute left-0 text-[10px] text-red-400 mt-2 italic">
            This field is required
          </p>
        )}
        {isSubmit &&
          input.monthInput !== "" &&
          (input.monthInput < 1 || input.monthInput > 12) && (
            <p className="absolute left-0 text-[10px] text-red-400 mt-2 italic">
              Must be a valid month
            </p>
          )}
      </div>
      {/* Year-Input */}
      <div className="relative">
        <p
          className={`uppercase text-sm font-bold ${
            (isSubmit && input.yearInput === "") ||
            (isSubmit &&
              input.yearInput !== "" &&
              (Number(input.yearInput) <= 0 ||
                Number(input.yearInput) > 2026)) ||
            (isSubmit &&
              input.dayInput !== "" &&
              input.monthInput !== "" &&
              input.yearInput !== "" &&
              !isValidDate(input.dayInput, input.monthInput, input.yearInput))
              ? "text-red-400"
              : "text-gray-500"
          } tracking-wide mb-1.5`}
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
          className={`border ${
            (isSubmit && input.yearInput === "") ||
            (isSubmit &&
              input.yearInput !== "" &&
              (Number(input.yearInput) <= 0 ||
                Number(input.yearInput) > 2026)) ||
            (isSubmit &&
              input.dayInput !== "" &&
              input.monthInput !== "" &&
              input.yearInput !== "" &&
              !isValidDate(input.dayInput, input.monthInput, input.yearInput))
              ? "border-red-400"
              : "border-gray-500/30"
          } p-3 rounded-md text-black font-extrabold w-28
          hover:border-purple-500 cursor-pointer focus:border-purple-500 outline-none caret-purple-500`}
        />
        {isSubmit && input.yearInput === "" && (
          <p className="absolute left-0 text-[10px] text-red-400 mt-2 italic">
            This field is required
          </p>
        )}
        {isSubmit &&
          input.yearInput !== "" &&
          (Number(input.yearInput) <= 0 || Number(input.yearInput) > 2026) && (
            <p className="absolute left-0 text-[10px] text-red-400 mt-2 italic">
              Must be a valid year
            </p>
          )}
      </div>
    </div>
  );
}

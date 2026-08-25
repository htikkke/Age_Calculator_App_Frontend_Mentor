export default function InputContainer() {
  return (
    <div className="flex items-center justify-start gap-8">
      <div>
        <p className="uppercase text-sm font-bold text-gray-500 tracking-wide mb-1.5">
          Day
        </p>
        <input
          type="number"
          id="day"
          placeholder="DD"
          min="1"
          max="31"
          className="border border-gray-500/30 p-3 rounded-md text-black font-extrabold w-24
          hover:border-purple-500 cursor-pointer focus:border-purple-500 outline-none caret-purple-500"
        />
      </div>
      <div>
        <p className="uppercase text-sm font-bold text-gray-500 tracking-wide mb-1.5">
          Month
        </p>
        <input
          type="number"
          id="month"
          placeholder="MM"
          min="1"
          max="12"
          className="border border-gray-500/30 p-3 rounded-md text-black font-extrabold w-24
          hover:border-purple-500 cursor-pointer focus:border-purple-500 outline-none caret-purple-500"
        />
      </div>
      <div>
        <p className="uppercase text-sm font-bold text-gray-500 tracking-wide mb-1.5">
          Year
        </p>
        <input
          type="number"
          id="year"
          placeholder="YYYY"
          min="0"
          max="2026"
          className="border border-gray-500/30 p-3 rounded-md text-black font-extrabold w-24
          hover:border-purple-500 cursor-pointer focus:border-purple-500 outline-none caret-purple-500"
        />
      </div>
    </div>
  );
}

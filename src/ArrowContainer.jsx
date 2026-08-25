import { useContext } from "react";
import { FormContext } from "./App";

export default function ArrowContainer() {
  const { setIsSubmit } = useContext(FormContext);
  return (
    <div className="relative mt-10 flex items-center justify-end">
      <div className="w-full h-px bg-slate-300"></div>
      <button
        onClick={() => setIsSubmit(true)}
        className="absolute right-0 p-4 rounded-full flex items-center justify-center cursor-pointer bg-purple-500 max-[500px]:right-35 max-[500px]:w-15
      hover:bg-black"
      >
        <img src="/images/icon-arrow.svg" />
      </button>
    </div>
  );
}

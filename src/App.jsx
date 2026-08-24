import InputContainer from "./InputContainer";
import ArrowContainer from "./ArrowContainer";
import ResultContainer from "./ResultContainer";

export default function App() {
  return (
    <div
      id="main-container"
      className="w-full max-w-xl bg-white shadow-2xl rounded-2xl rounded-br-[130px] p-8"
    >
      <InputContainer />
      <ArrowContainer />
      <ResultContainer />
    </div>
  );
}

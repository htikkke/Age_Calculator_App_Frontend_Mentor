export default function ResultContainer() {
  return (
    <div className="mt-10 flex flex-col gap-6">
      <p className="lowercase text-7xl text-black font-poppins-italic max-[500px]:text-5xl">
        <span className="text-purple-500 tracking-widest font-poppins-italic">
          --
        </span>
        years
      </p>
      <p className="lowercase text-7xl font-extrabold text-black font-poppins-italic max-[500px]:text-5xl">
        <span className="text-purple-500 tracking-widest font-poppins-italic">
          --
        </span>
        months
      </p>
      <p className="lowercase text-7xl font-extrabold text-black font-poppins-italic max-[500px]:text-5xl">
        <span className="text-purple-500 tracking-widest font-poppins-italic">
          --
        </span>
        Days
      </p>
    </div>
  );
}

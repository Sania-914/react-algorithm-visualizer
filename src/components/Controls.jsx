const Controls = ({
  generateNewArray,
  startBubbleSort,
  startMergeSort,
  speed,
  setSpeed,
  arraySize,
  setArraySize,
  isSorting
}) => {
  return (
    <div className="flex flex-col items-center gap-4 mb-6">

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={generateNewArray}
          disabled={isSorting}
          className={`bg-green-500 text-white px-4 py-2 rounded transition ${
            isSorting ? "opacity-50 cursor-not-allowed" : "hover:bg-green-600"
          }`}
        >
          New Array
        </button>

        <button
          onClick={startBubbleSort}
          disabled={isSorting}
          className={`bg-blue-500 text-white px-4 py-2 rounded transition ${
            isSorting ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-600"
          }`}
        >
          Start Bubble Sort
        </button>

        <button
          onClick={startMergeSort}
          disabled={isSorting}
          className={`bg-purple-500 text-white px-4 py-2 rounded transition ${
            isSorting ? "opacity-50 cursor-not-allowed" : "hover:bg-purple-600"
          }`}
        >
          Start Merge Sort
        </button>
      </div>

      {/* Speed Slider */}
      <div className="flex flex-col items-center w-64">
        <label className="text-sm mb-1">Speed: {speed} ms</label>
        <input
          type="range"
          min="10"
          max="200"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="w-full"
        />
      </div>

      {/* Array Size Slider */}
      <div className="flex flex-col items-center w-64">
        <label className="text-sm mb-1">Array Size: {arraySize}</label>
        <input
          type="range"
          min="10"
          max="100"
          value={arraySize}
          onChange={(e) => setArraySize(Number(e.target.value))}
          className="w-full"
        />
      </div>
    </div>
  );
};

export default Controls;
import { useEffect, useState } from "react";
import ArrayBars from "./components/ArrayBars";
import Controls from "./components/Controls";
import { generateArray } from "./utils/generateArray";
import { bubbleSort } from "./algorithms/bubbleSort";
import { mergeSort } from "./algorithms/mergeSort";

function App() {
  const [array, setArray] = useState([]);
  const [speed, setSpeed] = useState(50);
  const [arraySize, setArraySize] = useState(40);
  const [activeBars, setActiveBars] = useState([]);
  const [sortedBars, setSortedBars] = useState([]);
  const [isSorting, setIsSorting] = useState(false);

  // Generate initial array
  useEffect(() => {
    setArray(generateArray(arraySize));
  }, [arraySize]);

  // Generate new array
  const generateNewArray = () => {
    setArray(generateArray(arraySize));
    setActiveBars([]);
    setSortedBars([]);
  };

  // Bubble Sort
  const startBubbleSort = async () => {
    setIsSorting(true);
    await bubbleSort(array, setArray, setActiveBars, setSortedBars, speed);
    setIsSorting(false);
  };

  // Merge Sort
  const startMergeSort = async () => {
    setIsSorting(true);
    await mergeSort(array, setArray, setActiveBars, setSortedBars, speed);
    setIsSorting(false);
  };

  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-6">
        Interactive Algorithm Visualizer
      </h1>

      <Controls
        generateNewArray={generateNewArray}
        startBubbleSort={startBubbleSort}
        startMergeSort={startMergeSort}
        speed={speed}
        setSpeed={setSpeed}
        arraySize={arraySize}
        setArraySize={setArraySize}
        isSorting={isSorting}
      />

      <ArrayBars
        array={array}
        activeBars={activeBars}
        sortedBars={sortedBars}
      />
    </div>
  );
}

export default App;
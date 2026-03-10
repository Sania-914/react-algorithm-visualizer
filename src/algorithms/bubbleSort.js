import { sleep } from "../utils/sleep";

export const bubbleSort = async (
  array,
  setArray,
  setActiveBars,
  setSortedBars,
  speed
) => {

  let arr = [...array];
  let sorted = [];

  for (let i = 0; i < arr.length; i++) {

    for (let j = 0; j < arr.length - i - 1; j++) {

      setActiveBars([j, j + 1]);

      await sleep(speed);

      if (arr[j] > arr[j + 1]) {

        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;

        setArray([...arr]);

      }

    }

    sorted.push(arr.length - i - 1);
    setSortedBars([...sorted]);

  }

  setActiveBars([]);

};
import { sleep } from "../utils/sleep";

export const mergeSort = async (
  array,
  setArray,
  setActiveBars,
  setSortedBars,
  speed
) => {

  let arr = [...array];
  let sorted = [];

  const merge = async (start, mid, end) => {

    let left = arr.slice(start, mid + 1);
    let right = arr.slice(mid + 1, end + 1);
    let i = 0, j = 0, k = start;

    while (i < left.length && j < right.length) {

      setActiveBars([k]);
      await sleep(speed);

      if (left[i] <= right[j]) {
        arr[k] = left[i];
        i++;
      } else {
        arr[k] = right[j];
        j++;
      }

      setArray([...arr]);
      k++;
    }

    while (i < left.length) {
      arr[k] = left[i];
      i++; k++;
      setArray([...arr]);
      setActiveBars([k-1]);
      await sleep(speed);
    }

    while (j < right.length) {
      arr[k] = right[j];
      j++; k++;
      setArray([...arr]);
      setActiveBars([k-1]);
      await sleep(speed);
    }

  };

  const mergeSortRecursive = async (start, end) => {
    if (start >= end) return;

    const mid = Math.floor((start + end) / 2);
    await mergeSortRecursive(start, mid);
    await mergeSortRecursive(mid + 1, end);
    await merge(start, mid, end);
  };

  await mergeSortRecursive(0, arr.length - 1);

  setSortedBars([...Array(arr.length).keys()]);
  setActiveBars([]);
};
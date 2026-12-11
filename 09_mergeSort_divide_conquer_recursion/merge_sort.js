function merge(leftArray, rightArray) {
  let result = [];
  let i = 0;
  let j = 0;
  while (i < leftArray.length && j < rightArray.length) {
    if (leftArray[i] <= rightArray[j]) {
      result.push(leftArray[i]);
      i++;
    } else {
      result.push(leftArray[j]);
      j++;
    }
  }
}

function mergeSort(...array) {
  if (array.length <= 1) {
    return array;
  }
  // Divide
  let middle = Math.floor(array.length / 2);
  // TODO:: The last element in left array is not taken don't forget to go back to check it if something wrong has happened
  let leftArray = array.slice(0, middle);
  // TODO: It must be middle + 1
  let rightArray = array.slice(middle);
  // Recursion
  const sortedLeft = mergeSort(...leftArray);
  const sortedRight = mergeSort(...rightArray);

  // Merge
  return merge(sortedLeft, sortedRight);
}

const result = mergeSort(4, 8, 3, 9, 2, 1);

console.log(result);

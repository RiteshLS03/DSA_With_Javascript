let arr = [2, 5, 1, 9, 3];

const largArr = (arr) => {
  let largest = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
};

console.log(largArr(arr));

arr = [8, 3, 6, 0, 1];

const smallest = (arr) => {
  let smallest = Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
    }
  }

  return smallest;
};

console.log(smallest(arr));

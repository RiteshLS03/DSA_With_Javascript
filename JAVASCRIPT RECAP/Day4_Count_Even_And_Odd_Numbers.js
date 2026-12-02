let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 11, 11];

const countEvenOdd = (arr) => {
  let even = 0,
    odd = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 == 0) {
      even += 1;
    } else {
      odd += 1;
    }
  }
  return { even, odd };
};

console.log(countEvenOdd(arr));

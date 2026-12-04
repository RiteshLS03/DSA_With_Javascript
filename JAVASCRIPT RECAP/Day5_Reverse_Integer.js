function revInt(num) {
  //   let numCopy = num;
  let isNegative = false;
  let rev = null;
  if (num < 0) {
    isNegative = true;
  }

  while (num > 0) {
    let last = num % 10;
    rev = rev * 10 + last;
    num = Math.floor(num / 10);
  }

  return rev;
}

console.log(revInt(123));

const calcFact = (num) => {
  let sum = 1;

  for (let i = 1; i < num; i++) {
    let current = sum * i;
    sum += current;
  }

  return sum;
};

console.log(calcFact(5));

function transformToObjects(numberArray) {
  return numberArray.map((item) => ({ val: item }));
}

// Test Case
const result = transformToObjects([1, 2, 3]);
console.log(result);

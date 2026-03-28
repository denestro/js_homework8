function getMax(arr) {
    return Math.max(...arr);
  }
  
  console.log(getMax([1, 5, 3, 9, 2]));
  console.log(getMax([-10, -3, -50, -1]));
  console.log(getMax([100, 200, 50]));
  console.log(getMax([7]));
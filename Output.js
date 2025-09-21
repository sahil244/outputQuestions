const arr = [1, 2, 3, 4, [1, 2, 3]];
const arr2 = [...arr];
arr[3] = 10;
arr[4][1] = 50;
console.log(arr); 
console.log(arr2);

/*Perform the following using HOFs:

Using map, create a new array of squares.
Using filter, keep only prime numbers.
Using reduce, find the sum of all elements.
Using sort, arrange the elements in descending order.*/

let nums = [10, 3, 7, 20, 13, 2];
const D =nums.map(n=>n*2);
console.log(D);

const prime = nums.filter(n=>n%2==1);
console.log(prime)

const sum = nums.reduce((total, n) =>total + n, 0);
console.log(sum);

nums.sort((a,b)=>a-b);
console.log(nums);
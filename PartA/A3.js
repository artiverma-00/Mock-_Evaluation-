
function sumAll(...num){
              return num.reduce((a,b)=>a+b)
}
//sumAll(1, 2, 3, 4) // should return 10
console.log(sumAll(1, 2, 3, 4))
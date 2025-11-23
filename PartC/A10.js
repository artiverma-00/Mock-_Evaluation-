/*Create a function counter() that returns another function. Every call should increment and return the next number:

const c = counter();
c(); // 1
c(); // 2
c(); // 3*/
function counter (){
              let count = 0;
              function inner(){
                            count++;
                            console.log(count)
              }
              return inner;
}
const c = counter();
c(); // 1
c(); // 2
c(); // 3
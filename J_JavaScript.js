function checkResult(num1, num2){
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
 
  for(let letter of num1){
    if(alphabet.toLowerCase().includes(letter)){
      return NaN;
    }
  }
  for(let letter of num2){
    if(alphabet.toLowerCase().includes(letter)){
      return NaN;
    }
  }
  const result = Number(num1) - Number(num2);
  return result;

}

const input = require("fs").readFileSync(0, "utf-8").trim().split(" ");
const [x, y] = input;
console.log(checkResult(x, y));

// const result = checkResult('22', '2');
// console.log(result);
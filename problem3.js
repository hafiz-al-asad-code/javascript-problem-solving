function moveZerosToEnd(arr) {
    let countZero = 0;
    let new_arr = [];
    for(let number of arr){
        if(number === 0){
            countZero = countZero + 1;
            continue;
        }
        else{
            new_arr.push(number);
        }
      }
      if(countZero > 0){
        for(let i = 1; i <= countZero; i++){
            new_arr.push(0);
        }
    }
    return new_arr;
}

const moveZero = moveZerosToEnd([10, 0 ,5, 20, 0, 12, 0]);
console.log(moveZero);
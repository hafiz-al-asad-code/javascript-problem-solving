function ginortSOrder(input) {
    const new_input = input.split('');
    new_input.sort();

    let A = [];
    let remaining = '';
    let remainingSecond = '';
    let remainingThird = '';

    for(let letter of new_input){
      if(letter !== letter.toUpperCase()){
        A.push(letter);
      }
      else{
        remaining = remaining + letter;
      }
    }

      for(let letter of remaining){
        if(letter !== letter.toLowerCase()){
          A.push(letter);
      }
      else{
        remainingSecond = remainingSecond + letter;
      }
    }

    for(let item of remainingSecond){
      if((Number(item))%2 === 1){
        A.push(item);
       }
       else{
        remainingThird = remainingThird + item;
       }
    }

     for(let item of remainingSecond){
      if((Number(item))%2 === 0){
        A.push(item);
       }
    }
 
    return A.join('');
}

const makeSort = ginortSOrder("Sorting4321");
console.log(makeSort);//output: ginortS1324
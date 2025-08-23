// Write a function to replace smiley faces ":)" with sad faces ":(".

function replaceSmiley(input) {
   let new_input = input.split(' ');
  //  console.log(new_input);
  let replaced_input = [];
  for(let element of new_input){
    if(element === ':)'){
      replaced_input.push(':(');
    }
    else{
      replaced_input.push(element);
    }
  }
  return replaced_input.join(' ');
}

const replace = replaceSmiley(":) :) :) All smiles here :)");
console.log(replace);
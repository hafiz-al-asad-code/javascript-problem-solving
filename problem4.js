function checkDisarium(num) {
    const arrayOfNum = String(num).split('');
    let total = 0;
    let n = 1;
    for(let i = 0; i < arrayOfNum.length; i++){
      let power = Math.pow(arrayOfNum[i], n);
      total = total + power;
      n++;
    }
    if(total === num){
      return "Disarium";
    }
    else{
      return "Not Disarium";
    }
}

const disarium = checkDisarium(175);
console.log(disarium);
// Write a function to hide a credit card number.

function hideCreditCard(cardNumber) {
  let modifiedCardNumber = '';
    for(let i = 0; i < cardNumber.length; i++){
      if(i <= 11){
        modifiedCardNumber = modifiedCardNumber + '*';
      }
      else{
        modifiedCardNumber = modifiedCardNumber + cardNumber[i];
      }
    }
    return modifiedCardNumber;
}

const creditCard = hideCreditCard("1234567890123456");
console.log(creditCard);
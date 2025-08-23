function canBeNested(array1, array2) {
    let minOfArray1 = array1[0];
    let minOfArray2 = array2[0];
    let maxOfArray1 = array1[0];
    let maxOfArray2 = array2[0];

    for(let item of array1){
      if(item < minOfArray1){
        minOfArray1 = item;
      }
      if(item > maxOfArray1){
        maxOfArray1 = item;
      }
    }

    for(let item of array2){
      if(item < minOfArray2){
        minOfArray2 = item;
      }
      if(item > maxOfArray2){
        maxOfArray2 = item;
      }
    }

    if(minOfArray1 > minOfArray2 && maxOfArray1 < maxOfArray2){
      return true;
    }
    else{
      return false;
    }
}

const arr1 = [1, 2, 3, 4];
const arr2 = [0, 6];

const checkNested = canBeNested(arr1, arr2);
console.log(checkNested);
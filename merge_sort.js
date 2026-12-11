
let firstArray = 0
let lastArray = array.length-1
let middleArray =Math.floor (firstArray+lastArray) / 2
let middleInRightarray = middleArray +1
let result = [];
let i = 0;
let j = 0;
function mergeSort(...array){
   if (array.length <= 1) {
    return array;
   }
        let leftArray = array.slice (firstArray , middleInRightarray)
        let rightArray = array.slice (middleInRightarray)
mergeSort(leftArray)
mergeSort(rightArray)
return array;
}
mergeSort(4,8,3,9,2,1)

for ( i = 0 ; i < leftArray.length ; i++)
{
{
    if ( leftArray[i] < rightArray[j] )
    {
result.push(leftArray[i]);

    }
    else if  (leftArray[i] > rightArray[j])
    {
result.push(rightArray[j]);

    }
}
}


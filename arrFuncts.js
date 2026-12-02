import sampleArray from './arr.json' with {type : 'json'}

const arr = sampleArray.SampleArr
const seq = 'abcdefghijklmnopqrstuvwxyz'
const test = 'defgh'

//#region // GET LAST ELEMENT
// GET LAST ELEMENT
function getLastElement(arr){
    for(let i = 0; i < arr.length; i++){
    if(i === arr.length - 1){
        return(arr[i])
    }
}
return undefined
}

console.log(getLastElement(arr))
//#endregion
//#region // getStartingIndexfromSeq 
function getStartingIndexfromSeq(seq,test){
    let startingIndex = 0

    for(let i = 0; i < seq.length;i++){
        if(seq[i] === test[0]){
            startingIndex = i
            break;
        }
    }
    return startingIndex
}

console.log(getStartingIndexfromSeq(seq,test))
//#endregion
function countArray(arr){
    let count = 0
    for(let i = 0; i < arr.length; i++){
        count++
    }
    return count
}

console.log(countArray(seq))
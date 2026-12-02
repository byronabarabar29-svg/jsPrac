let arr = [1,3,8,4,12]


function twoSums(arr,target){
    let ans = []

    for(let i = 0; i < arr.length-1;i++){
        for(let j = i + 1; j < arr.length; j++){ // iterate through the list of itself
            if(arr[i]+arr[j] === target){
                // ans[0] = arr[i] // if value ang kuhaon
                // ans[1] = arr [j]

                ans[0] = i // if index
                ans[1] = j
                break
            }
        }
    }
    return ans
}

console.log(twoSums(arr,16))
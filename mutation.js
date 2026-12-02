function mutation(arr){
    const firstWord = arr[0].toLowerCase()
    const secWord = arr[1].toLowerCase()

    for(let i = 0 ; i < secWord.length; i++){
        let found = false
        for(let j = 0; j < firstWord.length;j++){
            if(secWord[i] === firstWord[j]){
                found = true;
                break
            }
        }
        if(found === false){
            return false

        }
    }
    return true
}

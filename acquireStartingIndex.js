const alpha = 'alphabet'
const prob = 'haet'


const acquireStartingIndex = (str) =>{
    let startIndex = 0;

    for(let i = 0; i < alpha.length; i++ ){
        if(alpha[i] === str[0]){
            startIndex = i;
            break;
        }
    }
    return startIndex
}

console.log(acquireStartingIndex(prob))

const checkElementMatch = (seq) =>{
    let startIndex = acquireStartingIndex(prob)
    for(let i = 0; i < seq.length;i++){
        if(seq[i] !== alpha[startIndex + i]){
            return alpha[startIndex + i]
        }
    }
    return undefined
}

console.log(checkElementMatch(prob))
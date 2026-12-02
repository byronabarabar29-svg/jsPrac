const word = "RePaper"

function isPalindrome(word){
  let count = 0
  let reversedWord = word.split("").reverse().join("")

  for (let i = 0; i < word.length; i++) {
    if (word[i].toLowerCase() === reversedWord[i].toLowerCase()) {
      count++
    }
  }
  if (count == word.length) {
    return true
  } else {
    return false
  }
}

function findPalindromeBreaks(words) {
  let count = 0
  const counts = []
  const indexes = []
  if (words.length <= 0) {
    return []
  }

  for (let i = 0; i < words.length; i++) {
    count = 0
    let currentWord = words[i].toLowerCase()
    let reversedWord = currentWord.split("").reverse().join("").toLowerCase()

    for(let j = 0; j < currentWord.length;j++){
      if(currentWord[j] === reversedWord[j]){
        count++
      }
    }
    counts.push(count)
  }
  
  for(let k = 0; k < counts.length; k++){
    if(counts[k] !== words[k].length){
      indexes.push(k)
    }
  }
  return indexes

}

const words = ["fly",'small','jamboree','three','euwee','euwee']

function findRepeatedPhrases(words, phraseLength) {
  const repeatedIndices = [];

  if (phraseLength >= words.length) {
    return [];
  }

  for (let i = 0; i <= words.length - phraseLength; i++) {
    const phrase = words.slice(i, i + phraseLength).join(" ");

    for (let j = 0; j <= words.length - phraseLength; j++) {
      if (i === j) {
        continue;
      }

      const comparedPhrase = words.slice(j, j + phraseLength).join(" ");

      if (phrase === comparedPhrase) {
        if (!repeatedIndices.includes(i)) {
          repeatedIndices.push(i);
        }

        break;
      }
    }
  }

  return repeatedIndices;
}

console.log(findRepeatedPhrases(words,1))

function analyzeTexts(texts,phraseLength){
  if(!texts){
    return []
  }

   return texts.map(text => {
    let repeatedPhrases = findRepeatedPhrases(text, phraseLength);
    let palindromeBreaks = findPalindromeBreaks(text);

    return {
      repeatedPhrases: repeatedPhrases,
      palindromeBreaks: palindromeBreaks
    };
  });
}
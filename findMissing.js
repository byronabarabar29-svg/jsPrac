function findMissingLetter(seq) {
  const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let startIndex = 0;

  // Loop 1: Find the starting index of seq in the alphabet
  for (let i = 0; i < alphabet.length; i++) {
    if (alphabet[i] === seq[0]) {
      startIndex = i;
      break;
    }
  }

  // Loop 2: Compare seq against the alphabet from startIndex
  for (let i = 0; i < seq.length; i++) {
    if (seq[i] !== alphabet[startIndex + i]) {
      return alphabet[startIndex + i];
    }
  }

  return undefined; // No missing letter found
}

// Examples
// console.log(findMissingLetter("abce"));          // "d"
// console.log(findMissingLetter(['O', 'Q', 'R'])); // "P"
// console.log(findMissingLetter("xyz"));           // undefined

console.log(findMissingLetter("abce"));          // "d"
console.log(findMissingLetter(['a','c','d']))
console.log(findMissingLetter('abcdef'))
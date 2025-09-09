function analyzeString() {
  const input = document.getElementById("inputString").value;

  // Total length
  document.getElementById("length").textContent = input.length;

  // Uppercase & Lowercase
  document.getElementById("uppercase").textContent = input.toUpperCase();
  document.getElementById("lowercase").textContent = input.toLowerCase();

  // Words array
  const words = input.trim().split(/\s+/);
  document.getElementById("wordCount").textContent = words.length;

  // Middle character
  if (words.length === 1) {
    const word = words[0];
    const mid = Math.floor(word.length / 2);
    const middleChar =
      word.length % 2 === 0
        ? word[mid - 1] + word[mid]
        : word[mid];
    document.getElementById("middleChar").textContent = middleChar;
  } else {
    document.getElementById("middleChar").textContent = "NA";
  }

  // Vowel & Consonant count
  const vowels = input.match(/[aeiouAEIOU]/g);
  const consonants = input.match(/[a-zA-Z]/g)?.filter(ch => !/[aeiouAEIOU]/.test(ch));

  document.getElementById("vowelCount").textContent = vowels ? vowels.length : 0;
  document.getElementById("consonantCount").textContent = consonants ? consonants.length : 0;

  // camelCase
  const camel = words
    .map((word, index) => {
      const lower = word.toLowerCase();
      return index === 0
        ? lower
        : lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join("");

  document.getElementById("camelCase").textContent = camel;
}


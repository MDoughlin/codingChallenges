function detectAI(text) {
  let index = text.split(" ");
  let left = "(";
  let right = ")";
  let dashes = 0;
  let parenthesis = 0;
  let word = 0;

  for (let i = 0; i < index.length; i++) {
    if (index[i] === "-") {
      dashes += 1;
      if (dashes >= 2) return "AI";
    } else if (index[i] === left || text[i] === right) {
      parenthesis += 1;
      if (parenthesis >= 4) return "AI";
    } else if (index[i].length >= 7) {
      word += 1;
      if (word >= 3) return "AI";
    }
  }
  return "Human";
}

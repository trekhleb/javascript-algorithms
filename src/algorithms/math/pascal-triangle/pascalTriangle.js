/**
 * @param {number} lineNumber - zero based.
 * @return {number[]}
 */
export default function pascalTriangle(lineNumber) {
  const currentLine = [1];

  const currentLineSize = lineNumber + 1;

  for (let numIndex = 1; numIndex < currentLineSize; numIndex += 1) {
    // See explanation of this formula in README.
    const previousCoefficient = currentLine[numIndex - 1];
    const coefficientMultiplier = lineNumber - numIndex + 1;
    const nextCoefficient = (previousCoefficient * coefficientMultiplier) / numIndex;

    currentLine[numIndex] = nextCoefficient;
  }

  return currentLine;
}

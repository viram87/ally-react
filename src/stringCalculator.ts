export function add(numbers: string): number {
  if (!numbers) return 0;

  const delimiters: string[] = [",", "\n", ";"];

  // Handle custom //... syntax if present
  let numberString = numbers.replace(/\\n/g, "\n"); // normalize \n
  if (numberString.startsWith("//")) {
    const delimiterEndIndex = numberString.indexOf("\n");
    const delimiterSection = numberString.substring(2, delimiterEndIndex);
    numberString = numberString.substring(delimiterEndIndex + 1);

    if (delimiterSection.startsWith("[")) {
      const customDelimiters = delimiterSection.match(/\[([^\]]+)\]/g);
      if (customDelimiters) {
        customDelimiters.forEach((d) => delimiters.push(d.slice(1, -1)));
      }
    } else {
      delimiters.push(delimiterSection);
    }
  }

  // Build the regex dynamically from all delimiters
  const delimiterRegex = new RegExp(
    delimiters.map((d) => d.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")
  );

  // Split numbers and convert to integers
  const nums = numberString
    .split(delimiterRegex)
    .map((n) => parseInt(n.trim(), 10));

  // Handle negatives
  const negatives = nums.filter((n) => n < 0);
  if (negatives.length > 0) {
    throw new Error(`Negative numbers not allowed: ${negatives.join(", ")}`);
  }

  // Sum numbers <= 1000
  return nums.filter((n) => n <= 1000).reduce((sum, n) => sum + n, 0);
}

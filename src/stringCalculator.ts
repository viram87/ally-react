export function add(numbers: string): number {
  if (!numbers) return 0;

  // Convert literal \n to actual newline characters for user input
  const processedNumbers = numbers.replace(/\\n/g, '\n');

  let delimiter = /[,\n]/;
  let numberString = processedNumbers;

  if (processedNumbers.startsWith('//')) {
    const delimiterEndIndex = processedNumbers.indexOf('\n');
    const delimiterSection = processedNumbers.substring(2, delimiterEndIndex);
    numberString = processedNumbers.substring(delimiterEndIndex + 1);

    if (delimiterSection.startsWith('[')) {
      const delimiters = delimiterSection.match(/\[([^\]]+)\]/g);
      if (delimiters) {
        const escapedDelimiters = delimiters.map((d) =>
          d.slice(1, -1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        );
        delimiter = new RegExp(escapedDelimiters.join('|'));
      }
    } else {
      delimiter = new RegExp(delimiterSection.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    }
  }

  const nums = numberString.split(delimiter).map((n) => parseInt(n.trim(), 10));

  const negatives = nums.filter((n) => n < 0);
  if (negatives.length > 0) {
    throw new Error(`Negative numbers not allowed: ${negatives.join(', ')}`);
  }

  return nums.filter((n) => n <= 1000).reduce((sum, n) => sum + n, 0);
}

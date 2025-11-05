export function add(numbers: string): number {
  if (!numbers) return 0;

  let delimiter = /[,\n]/;
  let numberString = numbers;

  if (numbers.startsWith('//')) {
    const delimiterEndIndex = numbers.indexOf('\n');
    const delimiterSection = numbers.substring(2, delimiterEndIndex);
    numberString = numbers.substring(delimiterEndIndex + 1);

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

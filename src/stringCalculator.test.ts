import { describe, it, expect } from 'vitest';
import { add } from './stringCalculator';

describe('String Calculator', () => {
  describe('Basic functionality', () => {
    it('returns 0 for empty string', () => {
      expect(add('')).toBe(0);
    });

    it('returns the number for single input', () => {
      expect(add('1')).toBe(1);
      expect(add('5')).toBe(5);
    });

    it('returns sum of two comma-separated numbers', () => {
      expect(add('1,2')).toBe(3);
      expect(add('10,20')).toBe(30);
    });

    it('handles multiple numbers', () => {
      expect(add('1,2,3,4,5')).toBe(15);
    });
  });

  describe('Delimiter support', () => {
    it('handles newline as delimiter', () => {
      expect(add('1\n2,3')).toBe(6);
      expect(add('1\n2\n3')).toBe(6);
    });

    it('supports custom single-character delimiter', () => {
      expect(add('//;\n1;2')).toBe(3);
      expect(add('//|\n1|2|3')).toBe(6);
    });

    it('supports custom multi-character delimiter', () => {
      expect(add('//[***]\n1***2***3')).toBe(6);
    });

    it('supports multiple custom delimiters', () => {
      expect(add('//[*][%]\n1*2%3')).toBe(6);
      expect(add('//[***][%%%]\n1***2%%%3')).toBe(6);
    });
  });

  describe('Validation', () => {
    it('throws error for negative numbers', () => {
      expect(() => add('1,-2,3')).toThrow('Negative numbers not allowed: -2');
    });

    it('throws error listing all negative numbers', () => {
      expect(() => add('-1,-2,3')).toThrow('Negative numbers not allowed: -1, -2');
    });

    it('ignores numbers greater than 1000', () => {
      expect(add('2,1001')).toBe(2);
      expect(add('1000,1001,2')).toBe(1002);
    });
  });
});

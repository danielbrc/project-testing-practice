import { capitalize, reverseString, calculator, caesarCipher, analyzeArray } from './main.js'

test('capitalize text', () => {
  expect(capitalize('progress')).toBe('PROGRESS');
});

test('revert a text', () => {
  expect(reverseString('Stranger Things')).toBe('sgnihT regnartS');
});

test('adds 1 + 2 to equal 3', () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test('subtract 5 - 3 to equal 2', () => {
  expect(calculator.subtract(5, 3)).toBe(2);
});

test('divide 8 by 2 results 4', () => {
  expect(calculator.divide(8, 2)).toBe(4);
});

test('multiply b by 2 results 16', () => {
  expect(calculator.multiply(8, 2)).toBe(16);
});

test('encrypt shift', () => {
  const abc = caesarCipher('xyz', 3)
  const hello = caesarCipher('HeLLo', -1);
  const hello2 = caesarCipher('Hello, World!', 3);

  expect(abc).toBe('abc');
  expect(hello).toBe('GdKKn');
  expect(hello2).toBe('Khoor, Zruog!');
});

test('array objectified', () => {
  const object = analyzeArray([1,8,3,4,2,6]);

  expect(object).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6
  });
});
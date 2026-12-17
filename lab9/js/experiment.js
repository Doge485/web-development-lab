const original = "42";
const converted = Number(original);
const decimal = 0.1 + 0.2;

console.table([
  { expression: '"42"', value: original, type: typeof original },
  { expression: 'Number("42")', value: converted, type: typeof converted },
  { expression: 'String(42)', value: String(converted), type: typeof String(converted) },
  { expression: 'Boolean(0)', value: Boolean(0), type: typeof Boolean(0) },
  { expression: '0.1 + 0.2', value: decimal, type: typeof decimal },
  { expression: '0.1 + 0.2 === 0.3', value: decimal === 0.3, type: typeof (decimal === 0.3) }
]);

console.table({
  sumTo: sumTo(10),
  factorial: factorial(5),
  isPrime: isPrime(17),
  fizzBuzz: fizzBuzz(15),
  countVowels: countVowels("Veloce"),
  isPalindrome: isPalindrome("Level"),
  maxOf: maxOf([-8, -2, -7]),
  digitSum: digitSum(12345)
});

function sumTo(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) sum += i;
  return sum;
}

function factorial(n) {
  if (n < 0 || n % 1 !== 0) return null;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function isPrime(n) {
  if (n < 2 || n % 1 !== 0) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function fizzBuzz(n) {
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result[i - 1] = "FizzBuzz";
    else if (i % 3 === 0) result[i - 1] = "Fizz";
    else if (i % 5 === 0) result[i - 1] = "Buzz";
    else result[i - 1] = i;
  }
  return result;
}

function countVowels(text) {
  const vowels = "aeiouAEIOUаэиоуөүяеёюйыАЭИОУӨҮЯЕЁЮЙЫ";
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    for (let j = 0; j < vowels.length; j++) {
      if (text[i] === vowels[j]) {
        count++;
        break;
      }
    }
  }
  return count;
}

function isPalindrome(text) {
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZАБВГДЕЁЖЗИЙКЛМНОӨПРСТУҮФХЦЧШЩЪЫЬЭЮЯ";
  const lower = "abcdefghijklmnopqrstuvwxyzабвгдеёжзийклмноөпрстуүфхцчшщъыьэюя";
  let word = "";
  for (let i = 0; i < text.length; i++) {
    let ch = text[i];
    if (ch === " ") continue;
    for (let j = 0; j < upper.length; j++) {
      if (ch === upper[j]) {
        ch = lower[j];
        break;
      }
    }
    word += ch;
  }
  for (let i = 0; i < word.length / 2; i++) {
    if (word[i] !== word[word.length - 1 - i]) return false;
  }
  return true;
}

function maxOf(numbers) {
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) max = numbers[i];
  }
  return max;
}

function digitSum(n) {
  if (n % 1 !== 0) return null;
  if (n < 0) n = -n;
  let sum = 0;
  while (n > 0) {
    const digit = n % 10;
    sum += digit;
    n = (n - digit) / 10;
  }
  return sum;
}

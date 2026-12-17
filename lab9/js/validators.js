function validateName(value) {
  const name = value.trim();
  return name.length >= 2 && name.length <= 50 && !/\p{N}/u.test(name);
}

function validateEmail(value) {
  return /^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value);
}

function validatePassword(value) {
  return value.length >= 8 && !/\s/.test(value) &&
    /[A-Za-zА-Яа-яЁёӨөҮү]/.test(value) && /[0-9]/.test(value);
}

function validateMessage(value) {
  const message = value.trim();
  return message.length >= 10 && message.length <= 500;
}

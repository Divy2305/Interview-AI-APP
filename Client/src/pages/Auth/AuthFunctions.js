
  function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

export { isValidEmail };

function isValidPassword(password) {
    return password.length >= 6;
}

export { isValidPassword };

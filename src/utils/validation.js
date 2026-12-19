function validateRegistration({ name, email, password }) {
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
    return 'Name must be between 2 and 80 characters.';
  }
  if (typeof email !== 'string' || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return 'Enter a valid email address.';
  }
  if (typeof password !== 'string' || password.length < 8 || password.length > 72) {
    return 'Password must be between 8 and 72 characters.';
  }
  return null;
}

function validateLogin({ email, password }) {
  if (typeof email !== 'string' || !email.trim() ||
      typeof password !== 'string' || !password) {
    return 'Email and password are required.';
  }
  if (email.length > 254 || password.length > 72) {
    return 'Invalid email or password.';
  }
  return null;
}

module.exports = { validateRegistration, validateLogin };

const test = require('node:test');
const assert = require('node:assert/strict');
const { validateRegistration, validateLogin } = require('../src/utils/validation');

test('valid registration details pass validation', () => {
  assert.equal(validateRegistration({
    name: 'Asha Rao', email: 'asha@example.com', password: 'securepass123'
  }), null);
});

test('registration rejects invalid email', () => {
  assert.equal(validateRegistration({
    name: 'Asha Rao', email: 'not-an-email', password: 'securepass123'
  }), 'Enter a valid email address.');
});

test('registration rejects short password', () => {
  assert.equal(validateRegistration({
    name: 'Asha Rao', email: 'asha@example.com', password: '123'
  }), 'Password must be between 8 and 72 characters.');
});

test('login requires email and password', () => {
  assert.equal(validateLogin({ email: '', password: '' }), 'Email and password are required.');
});

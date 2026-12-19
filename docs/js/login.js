const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');
const button = document.getElementById('loginButton');

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.textContent = '';
  button.disabled = true;
  button.textContent = 'Signing in...';

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        email: loginForm.email.value,
        password: loginForm.password.value
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Login failed.');
    window.location.href = '/dashboard.html';
  } catch (error) {
    message.textContent = error.message || 'Unable to connect to the server.';
  } finally {
    button.disabled = false;
    button.textContent = 'Sign in';
  }
});

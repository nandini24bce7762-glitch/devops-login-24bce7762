const registerForm = document.getElementById('registerForm');
const message = document.getElementById('message');
const button = document.getElementById('registerButton');

registerForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.textContent = '';
  message.className = 'message';
  button.disabled = true;
  button.textContent = 'Creating account...';

  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        name: registerForm.name.value,
        email: registerForm.email.value,
        password: registerForm.password.value
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Registration failed.');
    message.textContent = data.message;
    message.classList.add('success');
    registerForm.reset();
    setTimeout(() => { window.location.href = '/'; }, 1300);
  } catch (error) {
    message.textContent = error.message || 'Unable to connect to the server.';
  } finally {
    button.disabled = false;
    button.textContent = 'Create account';
  }
});

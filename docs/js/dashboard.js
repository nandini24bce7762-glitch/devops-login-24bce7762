async function loadProfile() {
  try {
    const response = await fetch('/api/auth/me', { credentials: 'same-origin' });
    if (!response.ok) {
      window.location.href = '/';
      return;
    }
    const data = await response.json();
    document.getElementById('userName').textContent = data.user.name;
    document.getElementById('profileName').textContent = data.user.name;
    document.getElementById('profileEmail').textContent = data.user.email;
  } catch {
    window.location.href = '/';
  }
}

document.getElementById('logoutButton').addEventListener('click', async () => {
  await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
  window.location.href = '/';
});

loadProfile();

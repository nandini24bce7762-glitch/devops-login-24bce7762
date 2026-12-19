
async function loadProfile() {
  try {
    const response = await fetch('/api/auth/me', {
      credentials: 'same-origin'
    });

    if (!response.ok) {
      window.location.href = '/';
      return;
    }

    const data = await response.json();

    document.getElementById('profileName').textContent = data.user.name;
    document.getElementById('profileEmail').textContent = data.user.email;

  } catch (error) {
    console.error('Unable to load profile:', error);
    window.location.href = '/';
  }
}

loadProfile();

document.getElementById('loginForm').addEventListener('submit', async function (e) {
    e.preventDefault();  //e for event

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const response = await fetch('http://127.0.0.1:5001/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (response.ok) {
        localStorage.setItem('access_token', data.access_token);
        document.getElementById('loginMessage').classList.remove('hidden');
        setTimeout(() => window.location.href = "./checkinn.html", 1500);
    } else {
        alert(data.msg || 'Login failed');
    }
});

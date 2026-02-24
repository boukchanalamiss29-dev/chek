function handleLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const role     = document.getElementById('role').value;

    if (!username || !password || !role) {
        alert('Veuillez remplir tous les champs.');
        return;
    }

    // Redirection selon rôle
    window.location.href = 'dashboard.html';
}

// Connexion aussi avec Entrée
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') handleLogin();
});

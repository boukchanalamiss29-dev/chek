document.addEventListener("DOMContentLoaded", function () {
    let articles = [
        {id: 1,  nom: "FOURNITURE DE BUREAUX",    categorie: "Bureautique", quantite: 96,   magasin: "DAP"},
        {id: 2,  nom: "BOULONNERIE + VISSERIE",    categorie: "Equipement",  quantite: 1056, magasin: "DAP"},
        {id: 6,  nom: "TUYAUTERIE + ACCESSOIRES",  categorie: "Equipement",  quantite: 1507, magasin: "DAPB"},
        {id: 8,  nom: "SOUPAPES + CLAPETS",        categorie: "Equipement",  quantite: 0,    magasin: "DAP"},
        {id: 10, nom: "VANNERIES + ROBINETTERIES", categorie: "Equipement",  quantite: 0,    magasin: "AMM"},
        {id: 11, nom: "RECHANGE ROBINETTERIES",    categorie: "Equipement",  quantite: 0,    magasin: "DAP"},
        {id: 12, nom: "SOUDURES",                  categorie: "Equipement",  quantite: 0,    magasin: "DAP"},
        {id: 13, nom: "CIMENTS + BRIQUES",         categorie: "Equipement",  quantite: 225,  magasin: "APH"},
        {id: 14, nom: "HUILES + GRAISSES",         categorie: "Equipement",  quantite: 161,  magasin: "AMM"},
        {id: 15, nom: "MANUTENTION",               categorie: "Equipement",  quantite: 96,   magasin: "DAPB"},
    ];

    let editingId = null;
    let nextId = 20;

    const tableBody = document.querySelector("#articlesTable tbody");

    function renderArticles(data) {
        tableBody.innerHTML = "";
        if (data.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:rgba(255,255,255,0.3);padding:30px;letter-spacing:2px">Aucun article trouvé</td></tr>';
            return;
        }
        data.forEach(article => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${article.id}</td>
                <td>${article.nom}</td>
                <td>${article.categorie}</td>
                <td>${article.quantite}</td>
                <td>${article.magasin}</td>
                <td>
                    <button class="editBtn" data-id="${article.id}">Modifier</button>
                    <button class="deleteBtn" data-id="${article.id}">Supprimer</button>
                </td>
            `;
            tableBody.appendChild(row);
        });

        // Edit buttons
        tableBody.querySelectorAll('.editBtn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                const art = articles.find(a => a.id === id);
                if (!art) return;
                editingId = id;
                document.getElementById('modalTitle').textContent = 'Modifier Article';
                document.getElementById('m-nom').value = art.nom;
                document.getElementById('m-cat').value = art.categorie;
                document.getElementById('m-qty').value = art.quantite;
                document.getElementById('m-mag').value = art.magasin;
                showModal();
            });
        });

        // Delete buttons
        tableBody.querySelectorAll('.deleteBtn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                if (confirm('Supprimer cet article ?')) {
                    articles = articles.filter(a => a.id !== id);
                    renderArticles(articles);
                }
            });
        });
    }

    renderArticles(articles);

    // Recherche dynamique
    document.getElementById("searchArticle").addEventListener("input", function () {
        const keyword = this.value.toLowerCase();
        const filtered = articles.filter(a =>
            a.nom.toLowerCase().includes(keyword) ||
            a.categorie.toLowerCase().includes(keyword) ||
            a.magasin.toLowerCase().includes(keyword)
        );
        renderArticles(filtered);
    });

    // Add button
    document.getElementById("addArticleBtn").addEventListener("click", openAddModal);

    // Expose functions globally (called from HTML)
    window.openAddModal = function() {
        editingId = null;
        document.getElementById('modalTitle').textContent = 'Nouvel Article';
        document.getElementById('m-nom').value = '';
        document.getElementById('m-cat').value = 'Equipement';
        document.getElementById('m-qty').value = '';
        document.getElementById('m-mag').value = 'DAP';
        showModal();
    };

    window.closeModal = function() {
        document.getElementById('modalOverlay').style.display = 'none';
    };

    window.saveArticle = function() {
        const nom = document.getElementById('m-nom').value.trim();
        const cat = document.getElementById('m-cat').value;
        const qty = parseInt(document.getElementById('m-qty').value) || 0;
        const mag = document.getElementById('m-mag').value;

        if (!nom) { alert('Le nom est obligatoire.'); return; }

        if (editingId !== null) {
            const art = articles.find(a => a.id === editingId);
            if (art) { art.nom = nom; art.categorie = cat; art.quantite = qty; art.magasin = mag; }
        } else {
            articles.push({ id: nextId++, nom, categorie: cat, quantite: qty, magasin: mag });
        }

        closeModal();
        renderArticles(articles);
    };

    function showModal() {
        const overlay = document.getElementById('modalOverlay');
        overlay.style.display = 'flex';
    }

    // Close modal clicking outside
    document.getElementById('modalOverlay').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });
});

document.addEventListener("DOMContentLoaded", function () {
    let magasins = [
        {id: 1, nom: "DAP",  localisation: "Zone industrielle A", capacite: 5000},
        {id: 2, nom: "DAPB", localisation: "Zone industrielle B", capacite: 3200},
        {id: 3, nom: "AMM",  localisation: "Atelier mécanique",   capacite: 2800},
        {id: 4, nom: "APH",  localisation: "Atelier phosphate",   capacite: 4100},
    ];

    let nextId = 5;
    const tableBody = document.querySelector("#magasinsTable tbody");

    function renderMagasins(data) {
        tableBody.innerHTML = "";
        if (data.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:rgba(255,255,255,0.3);padding:30px;letter-spacing:2px">Aucun magasin trouvé</td></tr>';
            return;
        }
        data.forEach(m => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${m.id}</td>
                <td>${m.nom}</td>
                <td>${m.localisation}</td>
                <td>${m.capacite.toLocaleString()}</td>
                <td>
                    <button class="editBtn" data-id="${m.id}">Modifier</button>
                    <button class="deleteBtn" data-id="${m.id}">Supprimer</button>
                </td>
            `;
            tableBody.appendChild(row);
        });

        tableBody.querySelectorAll('.deleteBtn').forEach(btn => {
            btn.addEventListener('click', function() {
                if (confirm('Supprimer ce magasin ?')) {
                    magasins = magasins.filter(m => m.id !== parseInt(this.dataset.id));
                    renderMagasins(magasins);
                }
            });
        });
    }

    renderMagasins(magasins);

    document.getElementById("searchMagasin").addEventListener("input", function () {
        const kw = this.value.toLowerCase();
        const filtered = magasins.filter(m =>
            m.nom.toLowerCase().includes(kw) ||
            m.localisation.toLowerCase().includes(kw)
        );
        renderMagasins(filtered);
    });

    document.getElementById("addMagasinBtn").addEventListener("click", function() {
        const nom = prompt("Nom du magasin :");
        if (!nom) return;
        const loc = prompt("Localisation :") || "";
        const cap = parseInt(prompt("Capacité :")) || 0;
        magasins.push({ id: nextId++, nom, localisation: loc, capacite: cap });
        renderMagasins(magasins);
    });
});

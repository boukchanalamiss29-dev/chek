document.addEventListener("DOMContentLoaded", function () {
    let mouvements = [
        {id: 1, article: "CIMENTS + BRIQUES", quantite: 50, source: "DAP",  dest: "AMM",  user: "Ahmed", date: "2026-02-11", raison: "Transfert régulier"},
        {id: 2, article: "HUILES + GRAISSES", quantite: 20, source: "AMM",  dest: "DAPB", user: "Sonia", date: "2026-02-10", raison: "Réapprovisionnement"},
        {id: 3, article: "MANUTENTION",       quantite: 10, source: "DAP",  dest: "DAPB", user: "Ali",   date: "2026-02-09", raison: "Urgent"},
    ];

    let nextId = 4;
    const tableBody = document.querySelector("#mouvementsTable tbody");

    function renderMouvements(data) {
        tableBody.innerHTML = "";
        if (data.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:rgba(255,255,255,0.3);padding:30px;letter-spacing:2px">Aucun mouvement trouvé</td></tr>';
            return;
        }
        data.forEach(mv => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${mv.id}</td>
                <td>${mv.article}</td>
                <td>${mv.quantite}</td>
                <td>${mv.source}</td>
                <td>${mv.dest}</td>
                <td>${mv.user}</td>
                <td>${mv.date}</td>
                <td>${mv.raison}</td>
            `;
            tableBody.appendChild(row);
        });
    }

    renderMouvements(mouvements);

    document.getElementById("searchMovement").addEventListener("input", function () {
        const kw = this.value.toLowerCase();
        const filtered = mouvements.filter(mv =>
            mv.article.toLowerCase().includes(kw) ||
            mv.source.toLowerCase().includes(kw) ||
            mv.dest.toLowerCase().includes(kw) ||
            mv.user.toLowerCase().includes(kw)
        );
        renderMouvements(filtered);
    });

    document.getElementById("addMovementBtn").addEventListener("click", function() {
        const article  = prompt("Article :"); if (!article) return;
        const quantite = parseInt(prompt("Quantité :")) || 0;
        const source   = prompt("Magasin source (DAP / DAPB / AMM / APH) :") || "DAP";
        const dest     = prompt("Magasin destination :") || "AMM";
        const user     = prompt("Utilisateur :") || "—";
        const raison   = prompt("Raison :") || "—";
        const date     = new Date().toISOString().slice(0, 10);
        mouvements.unshift({ id: nextId++, article, quantite, source, dest, user, date, raison });
        renderMouvements(mouvements);
    });
});

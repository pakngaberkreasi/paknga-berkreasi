document.addEventListener("DOMContentLoaded", () => {
    const artikelList = document.getElementById("artikel-list");
    if (artikelList) {
        fetch("articles.json")
            .then(res => res.json())
            .then(data => {
                data.forEach(artikel => {
                    const link = document.createElement("a");
                    link.href = `artikel.html?id=${artikel.id}`;
                    link.textContent = artikel.judul;
                    artikelList.appendChild(link);
                });
            });
    }

    const artikelContent = document.getElementById("artikel-content");
    if (artikelContent) {
        const params = new URLSearchParams(window.location.search);
        const id = params.get("id");
        fetch("articles.json")
            .then(res => res.json())
            .then(data => {
                const artikel = data.find(a => a.id === id);
                if (artikel) {
                    artikelContent.innerHTML = `<h2>${artikel.judul}</h2><p>${artikel.isi}</p>`;
                } else {
                    artikelContent.innerHTML = "<p>Artikel tidak ditemukan.</p>";
                }
            });
    }
});


document.addEventListener("DOMContentLoaded", () => {
  const photoInput = document.getElementById("photoInput");
  const uploadBtn = document.getElementById("uploadBtn");
  const gallery = document.getElementById("gallery");

  // Charger les images existantes
  loadGallery();

  uploadBtn.addEventListener("click", async () => {
    const files = photoInput.files;

    if (!files.length) {
      alert("Choisis au moins une image !");
      return;
    }

    if (files.length > 5) {
      alert("Tu ne peux téléverser que 5 photos maximum par envoi !");
      return;
    }

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("photos[]", files[i]);
    }

    const response = await fetch("upload.php", {
      method: "POST",
      body: formData
    });

    const result = await response.json();
    alert(result.message);
    if (result.success) loadGallery();
  });

  async function loadGallery() {
    const response = await fetch("images/");
    const text = await response.text();

    // Récupération simple des fichiers listés par le serveur
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, "text/html");
    const links = [...doc.querySelectorAll("a")]
      .map(a => a.getAttribute("href"))
      .filter(h => h.match(/\.(jpg|jpeg|png|gif)$/i));

    gallery.innerHTML = "";
    links.forEach(src => {
      const div = document.createElement("div");
      div.className = "photo-card";
      div.innerHTML = `
        <img src="images/${src}" alt="Souvenir de Kely">
        <button class="download-btn" onclick="downloadImage('images/${src}')">Télécharger</button>
      `;
      gallery.appendChild(div);
    });
  }
});

function downloadImage(url) {
  const a = document.createElement("a");
  a.href = url;
  a.download = url.split("/").pop();
  a.click();
}

function openLightbox(src) {
    const lightbox = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");

    img.src = src;
    lightbox.style.display = "flex";
}

// ❌ X tuşu
document.getElementById("closeBtn").onclick = function () {
    document.getElementById("lightbox").style.display = "none";
};

// 🖱️ Arka plana tıklayınca kapat
document.getElementById("lightbox").onclick = function (e) {
    if (e.target.id === "lightbox") {
        this.style.display = "none";
    }
};

// ⌨️ ESC ile kapat
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        document.getElementById("lightbox").style.display = "none";
    }
});

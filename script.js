// ===== CONTACT FORM KONTROLÜ =====
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Mesajınız gönderildi!");
        form.reset();
    });
}


// ===== ACCORDION (AÇILIR - KAPANIR BÖLÜMLER) =====
const titles = document.querySelectorAll(".accordion-title");

titles.forEach(title => {
    title.addEventListener("click", () => {
        const content = title.nextElementSibling;

        if (!content) return;

        if (content.style.display === "block") {
            content.style.display = "none";
        } else {
            content.style.display = "block";
        }
    });
});

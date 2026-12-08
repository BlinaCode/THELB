
const designerCards = document.querySelectorAll(".designer-card");

designerCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.classList.add("active");
  });

  card.addEventListener("mouseleave", () => {
    card.classList.remove("active");
  });
});

// Kontrollon formularin e kontaktit nëse ekziston në faqe
const contactLink = document.querySelector(".designer-contact-link");

if (contactLink) {
  contactLink.addEventListener("click", function () {
    console.log("The user is interested in booking a consultation.");
  });
}


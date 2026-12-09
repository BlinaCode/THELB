// ========================================
// THELB DESIGN STUDIO
// Interior Concept Customiser
// ========================================

document.addEventListener("DOMContentLoaded", function () {
  // --------------------------------------
  // HTML ELEMENTS
  // --------------------------------------

  const roomType = document.getElementById("roomType");
  const interiorStyle = document.getElementById("interiorStyle");

  const roomPreview = document.getElementById("roomPreview");
  const previewArea = document.getElementById("previewArea");

  const previewRoomName = document.getElementById("previewRoomName");
  const previewStyleName = document.getElementById("previewStyleName");
  const previewColourName = document.getElementById("previewColourName");
  const previewStatus = document.getElementById("previewStatus");

  const colourChoices = document.querySelectorAll(".colour-choice");

  const roomSize = document.getElementById("roomSize");
  const roomBudget = document.getElementById("roomBudget");

  const budgetResult = document.getElementById("budgetResult");
  const budgetMessage = document.getElementById("budgetMessage");

  const roomPhoto = document.getElementById("roomPhoto");

  // --------------------------------------
  // DEFAULT ROOM IMAGES
  // --------------------------------------

  const roomImages = {
    living: "images/home/living room.jpg",
    bedroom: "images/home/bedroom.jpg",
    dining: "images/home/dining room.jpg",
    kitchen: "images/home/kitchen.jpg",
    bathroom: "images/home/bathroom.jpg",
    office: "images/home/home office.jpg",
    workspace: "images/home/office workspace.jpg",
    kids: "images/home/kids room.jpg",
    hallway: "images/home/hallway.jpg",
    guest: "images/home/guest room.jpg",
  };

  // --------------------------------------
  // ROOM + STYLE CONCEPT IMAGES
  // --------------------------------------

  const roomStyleImages = {
    living: {
      modern: "images/home/living-modern.jpg",
      scandinavian: "images/home/living-scandinavian.jpg",
      japandi: "images/home/living-japandi.jpg",
    },

    bedroom: {
      minimalist: "images/home/bedroom-minimalist.jpg",
      luxury: "images/home/bedroom-luxury.jpg",
    },
  };

  // --------------------------------------
  // COLOUR NAMES
  // --------------------------------------

  const colourNames = {
    "#c8b49b": "Warm Beige",
    "#e8dfd1": "Ivory",
    "#b8c4b5": "Sage",
    "#a77d68": "Terracotta",
  };

  // --------------------------------------
  // STYLE FILTERS
  // --------------------------------------

  const styleFilters = {
    modern: "contrast(1.05) saturate(0.95)",
    minimalist: "brightness(1.08) saturate(0.75)",
    scandinavian: "brightness(1.08) saturate(0.85)",
    japandi: "sepia(0.15) saturate(0.85)",
    luxury: "contrast(1.12) saturate(1.05)",
  };

  // --------------------------------------
  // COLOUR FILTERS
  // --------------------------------------

  const colourFilters = {
    "#c8b49b": "sepia(0.12) saturate(0.9)",
    "#e8dfd1": "brightness(1.1) saturate(0.75)",
    "#b8c4b5": "hue-rotate(12deg) saturate(0.8)",
    "#a77d68": "sepia(0.25) saturate(1.15)",
  };

  // --------------------------------------
  // CURRENT SELECTIONS
  // --------------------------------------

  let selectedColour = "#c8b49b";
  let uploadedImage = false;
  let uploadedImageUrl = null;

  // --------------------------------------
  // UPDATE PREVIEW IMAGE
  // --------------------------------------

  function updatePreviewImage() {
    if (uploadedImage) {
      return;
    }

    const selectedRoom = roomType.value;
    const selectedStyle = interiorStyle.value;

    const conceptImage = roomStyleImages[selectedRoom]?.[selectedStyle];
    const fallbackImage = roomImages[selectedRoom];

    const imagePath = conceptImage || fallbackImage;

    if (!imagePath) {
      return;
    }

    roomPreview.onerror = function () {
      this.onerror = null;
      this.src = fallbackImage;
    };

    roomPreview.src = imagePath;

    roomPreview.alt =
      roomType.options[roomType.selectedIndex].text +
      " " +
      interiorStyle.options[interiorStyle.selectedIndex].text +
      " interior concept";
  }

  // --------------------------------------
  // UPDATE ROOM
  // --------------------------------------

  function updateRoom() {
    previewRoomName.textContent = roomType.options[roomType.selectedIndex].text;

    updatePreviewImage();
    updateAppearance();
  }

  // --------------------------------------
  // UPDATE INTERIOR STYLE
  // --------------------------------------

  function updateStyle() {
    previewStyleName.textContent =
      interiorStyle.options[interiorStyle.selectedIndex].text;

    updatePreviewImage();
    updateAppearance();
  }

  // --------------------------------------
  // UPDATE COLOUR
  // --------------------------------------

  colourChoices.forEach(function (button) {
    button.style.backgroundColor = button.dataset.colour;

    button.addEventListener("click", function () {
      selectedColour = button.dataset.colour;

      colourChoices.forEach(function (choice) {
        choice.classList.remove("selected");
        choice.setAttribute("aria-pressed", "false");
      });

      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");

      previewColourName.textContent =
        colourNames[selectedColour] || "Custom Colour";

      updateAppearance();
    });
  });

  // --------------------------------------
  // UPDATE VISUAL APPEARANCE
  // --------------------------------------

  function updateAppearance() {
    const selectedStyle = interiorStyle.value;

    const filters = [
      styleFilters[selectedStyle],
      colourFilters[selectedColour],
    ];

    roomPreview.style.filter = filters.filter(Boolean).join(" ");

    previewArea.style.backgroundColor = selectedColour;

    previewStatus.textContent = uploadedImage
      ? "Personal Photo"
      : "Concept Updated";
  }

  // --------------------------------------
  // ROOM SIZE AND BUDGET
  // --------------------------------------

  function updateBudget() {
    const size = Number(roomSize.value);
    const budget = Number(roomBudget.value);

    if (roomBudget.value && budget > 0) {
      budgetResult.textContent = "€" + budget.toLocaleString("en-US");
    } else {
      budgetResult.textContent = "Not specified";
    }

    if (roomSize.value && size > 0) {
      budgetMessage.textContent = "Your room size: " + size + " m²";
    } else {
      budgetMessage.textContent = "Room size not specified.";
    }
  }

  // --------------------------------------
  // PERSONAL ROOM PHOTO UPLOAD
  // --------------------------------------

  roomPhoto.addEventListener("change", function () {
    const file = roomPhoto.files[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      roomPhoto.value = "";
      return;
    }

    if (uploadedImageUrl) {
      URL.revokeObjectURL(uploadedImageUrl);
    }

    uploadedImageUrl = URL.createObjectURL(file);

    roomPreview.src = uploadedImageUrl;
    roomPreview.alt = "Your uploaded room photograph";

    uploadedImage = true;

    updateAppearance();
  });

  // --------------------------------------
  // EVENT LISTENERS
  // --------------------------------------

  roomType.addEventListener("change", updateRoom);
  interiorStyle.addEventListener("change", updateStyle);

  roomSize.addEventListener("input", updateBudget);
  roomBudget.addEventListener("input", updateBudget);

  // --------------------------------------
  // INITIAL DESIGN
  // --------------------------------------

  colourChoices.forEach(function (button) {
    button.style.backgroundColor = button.dataset.colour;

    button.setAttribute(
      "aria-pressed",
      button.dataset.colour === selectedColour ? "true" : "false",
    );
  });

  previewColourName.textContent = colourNames[selectedColour];

  updateRoom();
  updateStyle();
  updateBudget();
});

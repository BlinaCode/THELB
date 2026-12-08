// THELB - Design Studio

document.addEventListener("DOMContentLoaded", function () {
  const roomType = document.getElementById("roomType");
  const interiorStyle = document.getElementById("interiorStyle");
  const material = document.getElementById("material");
  const furniture = document.getElementById("furniture");

  const previewRoomName = document.getElementById("previewRoomName");
  const previewStyleName = document.getElementById("previewStyleName");
  const furnitureName = document.getElementById("furnitureName");

  const previewArea = document.getElementById("previewArea");
  const roomPreview = document.getElementById("roomPreview");
  const furniturePreview = document.getElementById("furniturePreview");

  const colourButtons = document.querySelectorAll(".colour-choice");
  const roomSize = document.getElementById("roomSize");
  const roomBudget = document.getElementById("roomBudget");
  const budgetResult = document.getElementById("budgetResult");
  const budgetMessage = document.getElementById("budgetMessage");

  const roomImages = {
    living: "images/home/living-room.jpg",
    bedroom: "images/home/bedroom.jpg",
    dining: "images/home/dining-room.jpg",
    kitchen: "images/home/kitchen.jpg",
    bathroom: "images/home/bathroom.jpg",
    office: "images/home/home-office.jpg",
    workspace: "images/home/home-office.jpg"
  };

  const furnitureItems = {
    sofa: {
      name: "Novaro Sofa",
      image: "images/furniture/novaro-sofa-beige.jpg"
    },
    "retro-sofa": {
      name: "Retro Sofa",
      image: "images/furniture/retro-sofa.jpg"
    },
    chair: {
      name: "Forma Chair",
      image: "images/furniture/forma-chair.jpg"
    },
    "boucle-chair": {
      name: "Bouclé Armchair",
      image: "images/furniture/boucle-armchair.jpg"
    },
    table: {
      name: "Atelier Coffee Table",
      image: "images/furniture/atelier-coffee-table-natural-oak.jpg"
    },
    "side-table": {
      name: "Travertine Side Table",
      image: "images/furniture/travertine-table.jpg"
    },
    lighting: {
      name: "Arc Floor Lamp",
      image: "images/furniture/lighting.jpg"
    },
    pendant: {
      name: "Industrial Pendant Light",
      image: "images/furniture/industrial-pendant.jpg"
    },
    sculpture: {
      name: "Abstract Sculpture",
      image: "images/furniture/abstract-sculpture.jpg"
    },
    vase: {
      name: "Ceramic Vase",
      image: "images/furniture/ceramic-vase.jpg"
    }
  };

  // Ndryshimi i llojit të dhomës
  if (roomType && roomPreview) {
    roomType.addEventListener("change", function () {
      const selectedRoom = roomType.value;
      const selectedOption = roomType.options[roomType.selectedIndex];

      if (previewRoomName) {
        previewRoomName.textContent = selectedOption.text;
      }

      if (roomImages[selectedRoom]) {
        roomPreview.src = roomImages[selectedRoom];
        roomPreview.alt = selectedOption.text + " interior design";
      }
    });
  }

  // Ndryshimi i stilit të interierit
  if (interiorStyle) {
    interiorStyle.addEventListener("change", function () {
      const selectedOption =
        interiorStyle.options[interiorStyle.selectedIndex];

      if (previewStyleName) {
        previewStyleName.textContent = selectedOption.text;
      }

      // Ndryshime të lehta vizuale sipas stilit
      const styleFilters = {
        modern: "contrast(1.04) saturate(0.95)",
        minimalist: "brightness(1.06) saturate(0.78)",
        classic: "sepia(0.12) contrast(1.04)",
        scandinavian: "brightness(1.08) saturate(0.82)",
        japandi: "sepia(0.16) saturate(0.85)",
        industrial: "contrast(1.12) saturate(0.72)",
        luxury: "contrast(1.08) saturate(1.08)",
        contemporary: "contrast(1.05) saturate(0.96)",
        mediterranean: "sepia(0.12) saturate(1.15)",
        bohemian: "saturate(1.2) contrast(1.02)"
      };

      if (roomPreview) {
        roomPreview.style.filter =
          styleFilters[interiorStyle.value] || "none";
      }
    });
  }

  // Ngjyrat e paletës
  colourButtons.forEach(function (button) {
    const colour = button.dataset.colour;

    if (colour) {
      button.style.backgroundColor = colour;
    }

    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", function () {
      colourButtons.forEach(function (item) {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");

      const selectedColour = button.dataset.colour;

      if (previewArea && selectedColour) {
        previewArea.style.backgroundColor = selectedColour;
        previewArea.style.borderColor = selectedColour;
      }

      // Ngjyra ndikon edhe në fotografinë e dhomës
      if (roomPreview && selectedColour) {
        const colourFilters = {
          "#c8b49b": "sepia(0.22) saturate(0.9)",
          "#858b70": "sepia(0.16) hue-rotate(18deg) saturate(0.9)",
          "#8b8177": "sepia(0.18) saturate(0.75)",
          "#a77d68": "sepia(0.28) saturate(1.1)",
          "#d6c5a8": "sepia(0.16) brightness(1.04)",
          "#52634f": "sepia(0.2) hue-rotate(25deg) saturate(0.85)",
          "#b8c4b5": "hue-rotate(12deg) saturate(0.8)",
          "#b58c91": "sepia(0.12) hue-rotate(310deg) saturate(0.9)",
          "#343b36": "brightness(0.88) saturate(0.8)",
          "#e8dfd1": "brightness(1.08) saturate(0.75)"
        };

        roomPreview.style.filter =
          colourFilters[selectedColour.toLowerCase()] || "none";
      }
    });
  });

  // Ndryshimi i materialit
  if (material) {
    material.addEventListener("change", function () {
      const selectedMaterial =
        material.options[material.selectedIndex].text;

      const previewStatus = document.querySelector(".preview-status");

      if (previewStatus) {
        previewStatus.textContent = "Material: " + selectedMaterial;
      }
    });
  }

  // Ndryshimi i mobilies dhe fotografisë së saj
  if (furniture && furniturePreview) {
    furniture.addEventListener("change", function () {
      const selectedFurniture = furnitureItems[furniture.value];

      if (!selectedFurniture) {
        return;
      }

      if (furnitureName) {
        furnitureName.textContent = selectedFurniture.name;
      }

      furniturePreview.src = selectedFurniture.image;
      furniturePreview.alt = selectedFurniture.name;

      furniturePreview.onerror = function () {
        furniturePreview.removeAttribute("src");
        furniturePreview.alt = "Furniture image unavailable";
      };
    });
  }

  // Llogaritja orientuese e buxhetit
  function updateBudget() {
    if (!roomSize || !roomBudget || !budgetResult || !budgetMessage) {
      return;
    }

    const size = Number(roomSize.value);
    const budget = Number(roomBudget.value);

    if (!size || size < 5 || !budget || budget < 100) {
      budgetResult.textContent = "€0";
      budgetMessage.textContent =
        "Enter a valid room size and budget.";
      return;
    }

    const estimatedCost = size * 180;

    budgetResult.textContent =
      "€" + estimatedCost.toLocaleString("en-US");

    if (budget >= estimatedCost) {
      budgetMessage.textContent =
        "Your budget covers this estimated design range.";
    } else {
      budgetMessage.textContent =
        "Your budget may need to be increased for this room size.";
    }
  }

  if (roomSize) {
    roomSize.addEventListener("input", updateBudget);
  }

  if (roomBudget) {
    roomBudget.addEventListener("input", updateBudget);
  }

  updateBudget();

  // Ngarkimi i fotografisë personale
  const roomPhoto = document.getElementById("roomPhoto");
  const uploadNote = document.querySelector(".upload-note");

  if (roomPhoto && roomPreview) {
    roomPhoto.addEventListener("change", function () {
      const file = roomPhoto.files[0];

      if (!file) {
        return;
      }

      if (!file.type.startsWith("image/")) {
        if (uploadNote) {
          uploadNote.textContent = "Please select a valid image.";
        }

        roomPhoto.value = "";
        return;
      }

      const imageURL = URL.createObjectURL(file);

      roomPreview.src = imageURL;
      roomPreview.alt = "Your uploaded room photograph";
      roomPreview.style.filter = "none";

      if (uploadNote) {
        uploadNote.textContent =
          "Your room photo has been uploaded successfully.";
      }
    });
  }
});




    



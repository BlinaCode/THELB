document.addEventListener("DOMContentLoaded", function () {
  // ELEMENTS
  const roomType = document.getElementById("roomType");
  const interiorStyle = document.getElementById("interiorStyle");
  const material = document.getElementById("material");

  const roomPreview = document.getElementById("roomPreview");
  const previewArea = document.getElementById("previewArea");
  const previewRoomName = document.getElementById("previewRoomName");
  const previewStyleName = document.getElementById("previewStyleName");
  const previewColourName = document.getElementById("previewColourName");
  const previewStatus = document.getElementById("previewStatus");

  const colourButtons = document.querySelectorAll(".colour-choice");

  const roomSize = document.getElementById("roomSize");
  const roomBudget = document.getElementById("roomBudget");
  const budgetResult = document.getElementById("budgetResult");
  const budgetMessage = document.getElementById("budgetMessage");

  const roomPhoto = document.getElementById("roomPhoto");
  const uploadNote = document.querySelector(".upload-note");

  const furnitureName = document.getElementById("furnitureName");
  const furniturePreview = document.getElementById("furniturePreview");
  const furnitureCheckboxes = document.querySelectorAll(".furniture-checkbox");
  const selectedFurnitureList = document.getElementById(
    "selectedFurnitureList",
  );

  const submitDesignButton = document.getElementById("submitDesign");

  // ROOM IMAGES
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

  // ROOM + STYLE IMAGES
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

  // FURNITURE
  const furnitureItems = {
    sofa: {
      name: "Oslo Sofa",
      image: "images/furniture/novaro-sofa-beige.jpg",
    },
    "retro-sofa": {
      name: "Retro Sofa",
      image: "images/furniture/retro-sofa.jpg",
    },
    chair: { name: "Forma Chair", image: "images/furniture/forma-chair.jpg" },
    "boucle-chair": {
      name: "Bouclé Armchair",
      image: "images/furniture/boucle-armchair.jpg",
    },
    table: {
      name: "Atelier Coffee Table",
      image: "images/furniture/atelier-coffee-table-natural-oak.jpg",
    },
    "side-table": {
      name: "Travertine Side Table",
      image: "images/furniture/travertine-table.jpg",
    },
    lighting: {
      name: "Arc Floor Lamp",
      image: "images/furniture/lighting.jpg",
    },
    pendant: {
      name: "Pendant Lamp",
      image: "images/furniture/industrial-pendant.jpg",
    },
    sculpture: {
      name: "Abstract Sculpture",
      image: "images/furniture/abstract-sculpture.jpg",
    },
    vase: { name: "Ceramic Vase", image: "images/furniture/ceramic-vase.jpg" },
  };

  // COLOUR NAMES
  const colourNames = {
    "#c8b49b": "Warm Beige",
    "#858b70": "Olive Green",
    "#8b8177": "Warm Grey",
    "#a77d68": "Terracotta",
    "#d6c5a8": "Soft Sand",
    "#52634f": "Forest Green",
    "#b8c4b5": "Sage",
    "#b58c91": "Muted Rose",
    "#343b36": "Charcoal",
    "#e8dfd1": "Ivory",
  };

  // STYLE FILTERS
  const styleFilters = {
    modern: "contrast(1.08) saturate(0.95)",
    minimalist: "brightness(1.08) saturate(0.75)",
    classic: "sepia(0.14) contrast(1.08)",
    scandinavian: "brightness(1.10) saturate(0.82)",
    japandi: "sepia(0.18) saturate(0.85)",
    industrial: "contrast(1.15) saturate(0.72)",
    luxury: "contrast(1.12) saturate(1.12)",
    contemporary: "contrast(1.06) saturate(1.02)",
    mediterranean: "sepia(0.14) saturate(1.18)",
    bohemian: "saturate(1.25) contrast(1.04)",
  };

  // COLOUR FILTERS
  const colourFilters = {
    "#c8b49b": "sepia(0.18) saturate(0.95)",
    "#858b70": "sepia(0.16) hue-rotate(18deg) saturate(0.9)",
    "#8b8177": "sepia(0.18) saturate(0.75)",
    "#a77d68": "sepia(0.25) saturate(1.1)",
    "#d6c5a8": "sepia(0.14) brightness(1.04)",
    "#52634f": "sepia(0.2) hue-rotate(25deg) saturate(0.85)",
    "#b8c4b5": "hue-rotate(12deg) saturate(0.8)",
    "#b58c91": "sepia(0.12) hue-rotate(310deg) saturate(0.9)",
    "#343b36": "brightness(0.88) saturate(0.8)",
    "#e8dfd1": "brightness(1.08) saturate(0.75)",
  };

  // MATERIAL FILTERS
  const materialFilters = {
    wood: "sepia(0.20) saturate(1.12)",
    marble: "brightness(1.08) contrast(1.05)",
    linen: "brightness(1.06) saturate(0.85)",
    stone: "grayscale(0.15) contrast(1.08)",
    boucle: "brightness(1.10) saturate(0.90)",
    velvet: "contrast(1.15) saturate(1.10)",
    leather: "sepia(0.12) contrast(1.12)",
    brass: "sepia(0.25) saturate(1.20)",
    ceramic: "brightness(1.04) saturate(0.95)",
  };

  let selectedColour = "#c8b49b";
  let uploadedRoomPhoto = null;

  // UPDATE ROOM IMAGE
  function updatePreviewImage() {
    if (!roomPreview || uploadedRoomPhoto) return;

    const selectedRoom = roomType.value;
    const selectedStyle = interiorStyle.value;

    const conceptImage = roomStyleImages[selectedRoom]?.[selectedStyle];
    const fallbackImage = roomImages[selectedRoom];

    if (!fallbackImage) return;

    roomPreview.onerror = function () {
      this.onerror = null;
      this.src = fallbackImage;
    };

    roomPreview.src = conceptImage || fallbackImage;
    roomPreview.alt =
      roomType.options[roomType.selectedIndex].text +
      " " +
      interiorStyle.options[interiorStyle.selectedIndex].text +
      " interior concept";
  }

  // UPDATE APPEARANCE
  function updateRoomAppearance() {
    if (!roomPreview) return;

    const filters = [
      styleFilters[interiorStyle?.value] || "",
      colourFilters[selectedColour] || "",
      materialFilters[material?.value] || "",
    ];

    roomPreview.style.filter = filters.filter(Boolean).join(" ") || "none";

    if (previewArea) {
      previewArea.style.backgroundColor = selectedColour;
    }

    if (previewColourName) {
      previewColourName.textContent = colourNames[selectedColour];
    }

    if (previewStatus) {
      previewStatus.textContent = uploadedRoomPhoto
        ? "Personal Photo"
        : "Concept Updated";
    }
  }

  // ROOM TYPE
  if (roomType) {
    roomType.addEventListener("change", function () {
      if (previewRoomName) {
        previewRoomName.textContent =
          roomType.options[roomType.selectedIndex].text;
      }

      updatePreviewImage();
      updateRoomAppearance();
    });
  }

  // INTERIOR STYLE
  if (interiorStyle) {
    interiorStyle.addEventListener("change", function () {
      if (previewStyleName) {
        previewStyleName.textContent =
          interiorStyle.options[interiorStyle.selectedIndex].text;
      }

      updatePreviewImage();
      updateRoomAppearance();
    });
  }

  // COLOUR PALETTE
  colourButtons.forEach(function (button) {
    const colour = button.dataset.colour;
    button.style.backgroundColor = colour;

    button.addEventListener("click", function () {
      selectedColour = colour;

      colourButtons.forEach(function (item) {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");

      updateRoomAppearance();
    });
  });

  // MATERIAL
  if (material) {
    material.addEventListener("change", updateRoomAppearance);
  }

  // FURNITURE SELECTION
  function updateFurniturePreview() {
    const selectedItems = Array.from(furnitureCheckboxes).filter(
      function (checkbox) {
        return checkbox.checked;
      },
    );

    if (selectedFurnitureList) {
      selectedFurnitureList.innerHTML = "";
    }

    selectedItems.forEach(function (checkbox) {
      const item = furnitureItems[checkbox.value];
      if (!item) return;

      if (selectedFurnitureList) {
        const tag = document.createElement("span");
        tag.className = "selected-furniture-item";
        tag.textContent = item.name;
        selectedFurnitureList.appendChild(tag);
      }
    });

    const firstItem = selectedItems.length
      ? furnitureItems[selectedItems[0].value]
      : furnitureItems.sofa;

    if (furniturePreview && firstItem) {
      furniturePreview.src = firstItem.image;
      furniturePreview.alt = firstItem.name;
    }

    if (furnitureName) {
      furnitureName.textContent = selectedItems.length
        ? selectedItems.length + " furniture items selected"
        : "Oslo Sofa";
    }
  }

  furnitureCheckboxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", updateFurniturePreview);
  });

  // ROOM SIZE AND BUDGET
  function updateBudget() {
    if (roomBudget && budgetResult) {
      const budget = Number(roomBudget.value);
      budgetResult.textContent =
        budget > 0 ? "€" + budget.toLocaleString("en-US") : "Not specified";
    }

    if (roomSize && budgetMessage) {
      const size = Number(roomSize.value);
      budgetMessage.textContent =
        size > 0 ? "Room size: " + size + " m²" : "Room size not specified.";
    }
  }

  roomSize?.addEventListener("input", updateBudget);
  roomBudget?.addEventListener("input", updateBudget);

  // PERSONAL ROOM PHOTO
  if (roomPhoto && roomPreview) {
    roomPhoto.addEventListener("change", function () {
      const file = roomPhoto.files[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        if (uploadNote) uploadNote.textContent = "Please select a valid image.";
        roomPhoto.value = "";
        return;
      }

      if (uploadedRoomPhoto) {
        URL.revokeObjectURL(uploadedRoomPhoto);
      }

      uploadedRoomPhoto = URL.createObjectURL(file);
      roomPreview.src = uploadedRoomPhoto;
      roomPreview.alt = "Your uploaded room photograph";

      if (uploadNote) {
        uploadNote.textContent =
          "Your room photo has been uploaded successfully.";
      }

      updateRoomAppearance();
    });
  }

  // SUBMIT DESIGN
  if (submitDesignButton) {
    submitDesignButton.addEventListener("click", function () {
      const getSelectedText = function (element) {
        if (!element || element.selectedIndex < 0) return "Not selected";
        return element.options[element.selectedIndex].text;
      };

      const selectedFurniture = Array.from(furnitureCheckboxes)
        .filter(function (checkbox) {
          return checkbox.checked;
        })
        .map(function (checkbox) {
          return furnitureItems[checkbox.value]?.name;
        })
        .filter(Boolean);

      const design = {
        room: getSelectedText(roomType),
        style: getSelectedText(interiorStyle),
        material: getSelectedText(material),
        colour: colourNames[selectedColour],
        furniture: selectedFurniture,
        roomSize: roomSize?.value || "",
        budget: roomBudget?.value || "",
        submittedAt: new Date().toISOString(),
      };

      localStorage.setItem("thelbSavedDesign", JSON.stringify(design));
      window.location.href = "consultation.html";
    });
  }


  // INITIAL STATE
  if (roomType && previewRoomName) {
    previewRoomName.textContent = roomType.options[roomType.selectedIndex].text;
  }

  if (interiorStyle && previewStyleName) {
    previewStyleName.textContent =
      interiorStyle.options[interiorStyle.selectedIndex].text;
  }

  colourButtons.forEach(function (button) {
    const isSelected = button.dataset.colour === selectedColour;
    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", isSelected ? "true" : "false");
  });

  updatePreviewImage();
  updateRoomAppearance();
  updateFurniturePreview();
  updateBudget();
});

  // =========================================
 // THELB - DESIGN STUDIO
 // =========================================

document.addEventListener("DOMContentLoaded", function () {

    const roomType = document.getElementById("roomType");
    const interiorStyle = document.getElementById("interiorStyle");
    const material = document.getElementById("material");

    const previewRoomName = document.getElementById("previewRoomName");
    const previewStyleName = document.getElementById("previewStyleName");

    const furnitureName = document.getElementById("furnitureName");
    const furniturePreview = document.getElementById("furniturePreview");

    const roomPreview = document.getElementById("roomPreview");
    const previewArea = document.getElementById("previewArea");

    const previewStatus = document.querySelector(".preview-status");
    const colourButtons = document.querySelectorAll(".colour-choice");

    const roomSize = document.getElementById("roomSize");
    const roomBudget = document.getElementById("roomBudget");

    const budgetResult = document.getElementById("budgetResult");
    const budgetMessage = document.getElementById("budgetMessage");

    const roomPhoto = document.getElementById("roomPhoto");
    const uploadNote = document.querySelector(".upload-note");

    // ROOM IMAGES

    const roomImages = {
        living: "images/home/living-room.jpg",
        bedroom: "images/home/bedroom.jpg",
        dining: "images/home/dining-room.jpg",
        kitchen: "images/home/kitchen.jpg",
        bathroom: "images/home/bathroom.jpg",
        office: "images/home/home-office.jpg",
        workspace: "images/home/home-office.jpg",
        kids: "images/home/bedroom.jpg",
        hallway: "images/home/living-room.jpg",
        guest: "images/home/bedroom.jpg"
    };

    // FURNITURE IMAGES

    const furnitureItems = {

        sofa: {
            name: "Oslo Sofa",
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
        bohemian: "saturate(1.25) contrast(1.04)"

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
        "#e8dfd1": "brightness(1.08) saturate(0.75)"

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
        ceramic: "brightness(1.04) saturate(0.95)"

    };

    let selectedColour = null;
    let uploadedRoomPhoto = null;

    // UPDATE ROOM APPEARANCE

    function updateRoomAppearance() {

        if (!roomPreview) return;

        const selectedStyle = interiorStyle
            ? interiorStyle.value
            : "";

        const selectedMaterial = material
            ? material.value
            : "";

        const styleFilter = styleFilters[selectedStyle] || "";

        const colourFilter = selectedColour
            ? colourFilters[selectedColour.toLowerCase()] || ""
            : "";

        const materialFilter =
            materialFilters[selectedMaterial] || "";

        roomPreview.style.filter = [
            styleFilter,
            colourFilter,
            materialFilter
        ].filter(Boolean).join(" ") || "none";

    }

    // ROOM TYPE

    if (roomType && roomPreview) {

        roomType.addEventListener("change", function () {

            const selectedRoom = roomType.value;

            const selectedOption =
                roomType.options[roomType.selectedIndex];

            if (previewRoomName) {
                previewRoomName.textContent = selectedOption.text;
            }

            if (!uploadedRoomPhoto && roomImages[selectedRoom]) {

                roomPreview.src = roomImages[selectedRoom];

                roomPreview.alt =
                    selectedOption.text + " interior design";

                updateRoomAppearance();

            }

        });

    }

    // INTERIOR STYLE

    if (interiorStyle) {

        interiorStyle.addEventListener("change", function () {

            const selectedOption =
                interiorStyle.options[interiorStyle.selectedIndex];

            if (previewStyleName) {
                previewStyleName.textContent = selectedOption.text;
            }

            updateRoomAppearance();

        });

    }

    // COLOUR PALETTE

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

            selectedColour = button.dataset.colour;

            if (previewArea && selectedColour) {

                previewArea.style.backgroundColor = selectedColour;
                previewArea.style.borderColor = selectedColour;

            }

            updateRoomAppearance();

        });

    });

    // MATERIAL

    if (material) {

        material.addEventListener("change", function () {

            const selectedOption =
                material.options[material.selectedIndex];

            if (previewStatus) {

                previewStatus.textContent =
                    "Material: " + selectedOption.text;

            }

            updateRoomAppearance();

        });

    }

    // MULTIPLE FURNITURE SELECTION

    const furnitureCheckboxes = document.querySelectorAll(
        ".furniture-checkbox"
    );

    const selectedFurnitureList = document.getElementById(
        "selectedFurnitureList"
    );

    function updateFurniturePreview() {

        const selectedItems = Array.from(furnitureCheckboxes)
            .filter(function (checkbox) {
                return checkbox.checked;
            });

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

        if (selectedItems.length > 0) {

            const firstItem =
                furnitureItems[selectedItems[0].value];

            if (furniturePreview && firstItem) {

                furniturePreview.src = firstItem.image;
                furniturePreview.alt = firstItem.name;

            }

            if (furnitureName) {

                furnitureName.textContent =
                    selectedItems.length + " furniture items selected";

            }

        } else {

            if (furniturePreview) {

                furniturePreview.src =
                    "images/furniture/novaro-sofa-beige.jpg";

                furniturePreview.alt = "Oslo Sofa";

            }

            if (furnitureName) {
                furnitureName.textContent = "Oslo Sofa";
            }

        }

    }

    furnitureCheckboxes.forEach(function (checkbox) {

        checkbox.addEventListener("change", updateFurniturePreview);

    });

    // BUDGET AND ROOM SIZE

    function updateBudget() {

        if (roomBudget && budgetResult) {

            const budget = Number(roomBudget.value);

            budgetResult.textContent =
                budget > 0
                    ? "€" + budget.toLocaleString("en-US")
                    : "Not specified";

        }

        if (roomSize && budgetMessage) {

            const size = Number(roomSize.value);

            budgetMessage.textContent =
                size > 0
                    ? "Room size: " + size + " m²"
                    : "Room size not specified.";

        }

    }

    if (roomSize) {
        roomSize.addEventListener("input", updateBudget);
    }

    if (roomBudget) {
        roomBudget.addEventListener("input", updateBudget);
    }

    updateBudget();

    // UPLOAD PERSONAL ROOM PHOTO

    if (roomPhoto && roomPreview) {

        roomPhoto.addEventListener("change", function () {

            const file = roomPhoto.files[0];

            if (!file) return;

            if (!file.type.startsWith("image/")) {

                if (uploadNote) {
                    uploadNote.textContent =
                        "Please select a valid image.";
                }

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

        });

    }

    


    // SUBMIT AND SAVE DESIGN

    const submitDesignButton = document.getElementById("submitDesign");
    const designSubmissionResult = document.getElementById("designSubmissionResult");

    if (submitDesignButton && designSubmissionResult) {

        submitDesignButton.addEventListener("click", function () {

            const getSelectedText = function (element) {
                if (!element || element.selectedIndex < 0) {
                    return "Not selected";
                }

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
                colour: selectedColour || "Not selected",
                furniture: selectedFurniture,
                roomSize: roomSize ? roomSize.value : "",
                budget: roomBudget ? roomBudget.value : "",
                submittedAt: new Date().toISOString()
            };

            localStorage.setItem(
                "thelbSavedDesign",
                JSON.stringify(design)
            );

            designSubmissionResult.replaceChildren();

            const heading = document.createElement("h3");
            heading.textContent = "Your Design Has Been Saved";

            const details = document.createElement("p");
            details.textContent =
                "Room: " + design.room +
                " | Style: " + design.style +
                " | Material: " + design.material +
                " | Colour: " + design.colour +
                " | Furniture: " +
                (design.furniture.join(", ") || "None selected") +
                " | Size: " + (design.roomSize || "Not specified") + " m²" +
                " | Budget: " + (design.budget ? "€" + design.budget : "Not specified");

            const contactLink = document.createElement("a");
            contactLink.href = "consultation.html";
            contactLink.textContent = "Continue to Designer Consultation";

            designSubmissionResult.appendChild(heading);
            designSubmissionResult.appendChild(details);
            designSubmissionResult.appendChild(contactLink);

        });

    }

    // INITIAL PREVIEW

    updateRoomAppearance();
    updateFurniturePreview();

});












    



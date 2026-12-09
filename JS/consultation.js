const consultationForm = document.getElementById("consultationForm");

if (consultationForm) {
    const consultationDate = document.getElementById("consultationDate");
    const formContainer = document.querySelector(".consultation-form-container");

    // Prevent selecting a date in the past
    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    consultationDate.min = localToday;

    consultationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("consultationEmail").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const spaceType = document.getElementById("spaceType").value;
        const date = consultationDate.value;
        const contactMethod = document.getElementById("contactMethod").value;

        const message = document.getElementById("consultationMessage");

        message.textContent = "";
        message.className = "consultation-message";

        // Check required fields
        if (
            fullName === "" ||
            email === "" ||
            phone === "" ||
            spaceType === "" ||
            date === "" ||
            contactMethod === ""
        ) {
            message.textContent = "Please complete all required fields.";
            message.classList.add("error");
            return;
        }

        // Check email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            message.textContent = "Please enter a valid email address.";
            message.classList.add("error");
            return;
        }

        // Check phone number
        if (phone.length < 7) {
            message.textContent = "Please enter a valid phone number.";
            message.classList.add("error");
            return;
        }

        // Check date
        if (date < localToday) {
            message.textContent = "Please select a future date.";
            message.classList.add("error");
            return;
        }

        // Assign a designer according to the selected space
        let designer;

        if (spaceType === "living-room" || spaceType === "bedroom") {
            designer = {
                name: "Arta Krasniqi",
                role: "Interior Designer",
                image: "images/designers/designer-1.jpg",
                description:
                    "Arta will help you create a warm, balanced and comfortable living space."
            };
        } else if (spaceType === "kitchen" || spaceType === "bathroom") {
            designer = {
                name: "Dren Gashi",
                role: "Space Planning Designer",
                image: "images/designers/designer-2.jpg",
                description:
                    "Dren will help you plan a practical, functional and well-organised space."
            };
        } else {
            designer = {
                name: "Elira Berisha",
                role: "Materials & Colour Specialist",
                image: "images/designers/designer-3.jpg",
                description:
                    "Elira will help you explore colours, materials and textures for your project."
            };
        }

        // Create the confirmation section
        const confirmation = document.createElement("div");
        confirmation.className = "consultation-confirmation";

        const heading = document.createElement("p");
        heading.className = "confirmation-label";
        heading.textContent = "REQUEST RECEIVED";

        const title = document.createElement("h2");
        title.textContent = "Thank you for choosing THELB.";

        const description = document.createElement("p");
        description.className = "confirmation-description";
        description.textContent =
            "Your consultation request has been received successfully. The designer who will guide you through your project is:";

        const designerCard = document.createElement("div");
        designerCard.className = "confirmation-designer";

        const designerLink = document.createElement("a");
        designerLink.href = "designers.html";
        designerLink.className = "confirmation-designer-link";
        designerLink.setAttribute(
            "aria-label",
            "View " + designer.name + "'s profile"
        );

        const designerImage = document.createElement("img");
        designerImage.src = designer.image;
        designerImage.alt = designer.name;

        designerLink.appendChild(designerImage);

        const designerInfo = document.createElement("div");
        designerInfo.className = "confirmation-designer-info";

        const designerName = document.createElement("h3");
        designerName.textContent = designer.name;

        const designerRole = document.createElement("p");
        designerRole.className = "confirmation-role";
        designerRole.textContent = designer.role;

        const designerDescription = document.createElement("p");
        designerDescription.textContent = designer.description;

        const profileLink = document.createElement("a");
        profileLink.href = "designers.html";
        profileLink.className = "confirmation-profile-link";
        profileLink.textContent = "VIEW DESIGNER PROFILE";

        designerInfo.append(
            designerName,
            designerRole,
            designerDescription,
            profileLink
        );

        designerCard.append(designerLink, designerInfo);

        const closing = document.createElement("p");
        closing.className = "confirmation-closing";
        closing.textContent =
            "We look forward to bringing your vision to life.";

        confirmation.append(
            heading,
            title,
            description,
            designerCard,
            closing
        );

        // Replace the form with the confirmation
        consultationForm.style.display = "none";
        formContainer.appendChild(confirmation);
    });
}

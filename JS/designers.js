// Designer card hover effect
const designerCards = document.querySelectorAll(".designer-card");

designerCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
        card.classList.add("active");
    });

    card.addEventListener("mouseleave", () => {
        card.classList.remove("active");
    });
});

// Designer information
const designers = [
    {
        name: "Arta Krasniqi",
        role: "Lead Interior Designer",
        greeting: "Hello! I'm Arta. I'd love to help you create a warm and welcoming space. What room are you planning to design?",
        replies: [
            "That sounds lovely! Do you have a particular style in mind?",
            "I would be happy to help you with that. Do you have any inspiration photos?",
            "Thank you for sharing your ideas. We can explore colours, furniture and details together."
        ]
    },
    {
        name: "Dren Gashi",
        role: "Space Planning Specialist",
        greeting: "Hello! I'm Dren. I can help you make the most of your space. Which room would you like to plan?",
        replies: [
            "Interesting project! How large is the space you are working with?",
            "We can look at the layout and find a practical solution for your room.",
            "Thanks for explaining. Do you have measurements or a floor plan available?"
        ]
    },
    {
        name: "Elira Berisha",
        role: "Materials & Colour Designer",
        greeting: "Hello! I'm Elira. I would love to help you explore colours, textures and materials for your interior.",
        replies: [
            "Lovely! Are you drawn to warm neutral tones or more expressive colours?",
            "We can explore different materials and textures to find the right combination.",
            "That gives us a good starting point. Do you prefer natural materials such as wood and stone?"
        ]
    }
];

// Keep a separate conversation for each designer
const conversations = {};

// Create a contact button for every designer
designerCards.forEach((card, index) => {
    const designer = designers[index];

    if (!designer) return;

    const info = card.querySelector(".designer-info");
    if (!info) return;

    const contactButton = document.createElement("button");
    contactButton.type = "button";
    contactButton.className = "designer-chat-button";
    contactButton.textContent = `CONTACT ${designer.name.split(" ")[0]}`;

    info.appendChild(contactButton);

    contactButton.addEventListener("click", () => {
        openDesignerChat(index);
    });
});

// Create the chat window
const chatWindow = document.createElement("section");
chatWindow.className = "designer-chat-window";
chatWindow.setAttribute("aria-label", "Designer chat");
chatWindow.hidden = true;

chatWindow.innerHTML = `
    <div class="designer-chat-header">
        <div>
            <p class="chat-small-label">THELB MESSAGES</p>
            <h3 class="chat-designer-name">Designer</h3>
            <span class="chat-status">Available to help</span>
        </div>

        <button type="button" class="chat-close" aria-label="Close chat">
            &times;
        </button>
    </div>

    <div class="designer-chat-messages" aria-live="polite"></div>

    <form class="designer-chat-form">
        <input
            type="text"
            class="designer-chat-input"
            placeholder="Write your message..."
            aria-label="Write your message"
            required
        >
        <button type="submit" class="designer-chat-send">
            Send
        </button>
    </form>

    <p class="chat-demo-note">
        Demonstration chat – replies are automated.
    </p>
`;

document.body.appendChild(chatWindow);

const chatName = chatWindow.querySelector(".chat-designer-name");
const chatMessages = chatWindow.querySelector(".designer-chat-messages");
const chatForm = chatWindow.querySelector(".designer-chat-form");
const chatInput = chatWindow.querySelector(".designer-chat-input");
const closeChat = chatWindow.querySelector(".chat-close");

let activeDesignerIndex = null;

// Add a message to the chat
function addChatMessage(text, sender) {
    const bubble = document.createElement("div");
    bubble.className = `chat-message ${sender}`;
    bubble.textContent = text;

    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Open the conversation with the selected designer
function openDesignerChat(index) {
    const designer = designers[index];

    activeDesignerIndex = index;
    chatName.textContent = designer.name;

    chatMessages.innerHTML = "";

    if (!conversations[index]) {
        conversations[index] = [
            {
                text: designer.greeting,
                sender: "designer"
            }
        ];
    }

    conversations[index].forEach((message) => {
        addChatMessage(message.text, message.sender);
    });

    chatWindow.hidden = false;
    chatInput.focus();
}

// Send a message and receive an automatic reply
chatForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const text = chatInput.value.trim();

    if (text === "" || activeDesignerIndex === null) return;

    const index = activeDesignerIndex;

    if (!conversations[index]) {
        conversations[index] = [];
    }

    conversations[index].push({
        text: text,
        sender: "client"
    });

    addChatMessage(text, "client");
    chatInput.value = "";

    const designer = designers[index];

    // Select an automatic reply
    const replyIndex = conversations[index].filter(
        (message) => message.sender === "client"
    ).length - 1;

    const reply = designer.replies[
        replyIndex % designer.replies.length
    ];

    // Simulate a short response delay
    setTimeout(() => {
        // Do not display the reply in the wrong conversation
        if (activeDesignerIndex !== index) return;

        conversations[index].push({
            text: reply,
            sender: "designer"
        });

        addChatMessage(reply, "designer");
    }, 800);
});

// Close the chat window
closeChat.addEventListener("click", () => {
    chatWindow.hidden = true;
});

// Consultation link
const contactLink = document.querySelector(".designer-contact-link");

if (contactLink) {
    contactLink.addEventListener("click", function () {
        console.log("The user is interested in booking a consultation.");
    });
}


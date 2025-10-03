const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

// Format AI response: preserves line breaks and code blocks
function formatAIResponse(text) {
    return text
        .replace(/```([\s\S]*?)```/g, '<pre>$1</pre>') // code blocks
        .replace(/\n/g, "<br>");
}

// Show AI typing animation
async function showBotTyping(message) {
    const botMsgDiv = document.createElement("div");
    botMsgDiv.classList.add("message", "bot-msg");
    chatBox.appendChild(botMsgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;

    let i = 0;
    const interval = setInterval(() => {
        botMsgDiv.innerHTML = formatAIResponse(message.slice(0, i)) + '<span class="blinker">|</span>';
        chatBox.scrollTop = chatBox.scrollHeight;
        i++;
        if (i > message.length) clearInterval(interval);
    }, 10);
}

// Send user message
async function sendMessage() {
    const prompt = userInput.value.trim();
    if (!prompt) return;

    // Show user message
    const userMsgDiv = document.createElement("div");
    userMsgDiv.classList.add("message", "user-msg");
    userMsgDiv.textContent = prompt;
    chatBox.appendChild(userMsgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    userInput.value = "";

    try {
        const response = await fetch("/ai", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt })
        });
        const data = await response.json();

        // Show AI message with typing effect
        await showBotTyping(data.answer);
    } catch (err) {
        console.error(err);
        const errorDiv = document.createElement("div");
        errorDiv.classList.add("message", "bot-msg");
        errorDiv.textContent = "Error: Unable to get AI response.";
        chatBox.appendChild(errorDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}

// Send on button click
sendBtn.addEventListener("click", sendMessage);

// Send on Enter key
userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});

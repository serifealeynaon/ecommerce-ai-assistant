const chatContainer = document.getElementById("chat-container");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const clearBtn = document.getElementById("clear-btn");

let sessionId = null;
let isLoading = false;

// Send message
async function sendMessage(text) {
  const message = text || userInput.value.trim();
  if (!message || isLoading) return;

  userInput.value = "";
  appendMessage("user", message);
  setLoading(true);

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, sessionId }),
    });

    const data = await res.json();

    if (res.ok) {
      sessionId = data.sessionId;
      appendMessage("assistant", data.reply);
    } else {
      appendMessage("assistant", `⚠️ ${data.error || "Something went wrong."}`);
    }
  } catch (err) {
    appendMessage("assistant", "⚠️ Could not connect to the server.");
  } finally {
    setLoading(false);
  }
}

// Append a message bubble to the chat
function appendMessage(role, content) {
  // Remove typing indicator if present
  const typing = document.querySelector(".typing-wrapper");
  if (typing) typing.remove();

  const div = document.createElement("div");
  div.className = `message ${role}`;
  div.innerHTML = `<div class="message-content">${formatMessage(content)}</div>`;
  chatContainer.appendChild(div);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Basic markdown-like formatting
function formatMessage(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n- /g, "\n• ")
    .replace(/\n\d+\. /g, (match) => `\n${match.trim()} `)
    .replace(/\n/g, "<br>");
}

// Show/hide typing indicator
function setLoading(state) {
  isLoading = state;
  sendBtn.disabled = state;

  if (state) {
    const wrapper = document.createElement("div");
    wrapper.className = "message assistant typing-wrapper";
    wrapper.innerHTML = `
      <div class="message-content">
        <div class="typing">
          <span></span><span></span><span></span>
        </div>
      </div>`;
    chatContainer.appendChild(wrapper);
    chatContainer.scrollTop = chatContainer.scrollHeight;
  }
}

// Clear conversation
clearBtn.addEventListener("click", async () => {
  if (sessionId) {
    await fetch("/api/chat/clear", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    });
  }
  sessionId = null;

  // Keep only the welcome message
  const messages = chatContainer.querySelectorAll(".message");
  messages.forEach((msg, i) => {
    if (i > 0) msg.remove();
  });
});

// Suggestion buttons
document.querySelectorAll(".suggestion").forEach((btn) => {
  btn.addEventListener("click", () => {
    sendMessage(btn.dataset.msg);
  });
});

// Enter to send
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// Focus input on load
userInput.focus();

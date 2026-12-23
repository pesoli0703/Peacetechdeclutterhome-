(function () {
  const toggleBtn = document.getElementById("aiChatToggle");
  const panel = document.getElementById("aiChatPanel");
  const closeBtn = document.getElementById("aiChatClose");
  const messagesEl = document.getElementById("aiChatMessages");
  const form = document.getElementById("aiChatForm");
  const input = document.getElementById("aiChatInput");
  const quickBtns = document.querySelectorAll("[data-ai-prompt]");

  if (!toggleBtn || !panel || !form) return;

  const history = [];

  function formatText(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }

  function addMessage(role, text) {
    const div = document.createElement("div");
    div.className = `ai-msg ${role}`;
    div.innerHTML = formatText(text);
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  async function sendMessage(text) {
    const clean = text.trim();
    if (!clean) return;
    addMessage("user", clean);
    input.value = "";

    const typing = document.createElement("div");
    typing.className = "ai-msg assistant typing";
    typing.textContent = "Typing...";
    messagesEl.appendChild(typing);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    try {
      const items = typeof INVENTORY !== "undefined" ? INVENTORY : [];
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean, history, items })
      });
      const data = await res.json();
      typing.remove();
      const reply = data.reply || "Please message us on WhatsApp at 0810 961 5982.";
      addMessage("assistant", reply);
      history.push({ role: "user", text: clean });
      history.push({ role: "assistant", text: reply });
    } catch (_) {
      typing.remove();
      addMessage(
        "assistant",
        "Sorry, I had trouble connecting. You can chat with us directly on WhatsApp at **0810 961 5982**."
      );
    }
  }

  toggleBtn.addEventListener("click", () => {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) {
      input.focus();
    }
  });

  closeBtn.addEventListener("click", () => {
    panel.classList.remove("open");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(input.value);
  });

  quickBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      sendMessage(btn.getAttribute("data-ai-prompt"));
    });
  });
})();

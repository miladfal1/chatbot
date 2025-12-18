const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

const chatToggle = document.getElementById("chat-toggle");
const chatContainer = document.getElementById("chat-container");
const closeChat = document.getElementById("close-chat");

function linkify(text) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.replace(urlRegex, function (url) {
    return `<a href="${url}" target="_blank" style="color:#0078ff;text-decoration:underline;">${url}</a>`;
  });
}


chatToggle.addEventListener("click", () => {
  chatContainer.style.display = "flex";
});

closeChat.addEventListener("click", () => {
  chatContainer.style.display = "none";
});

function addMessage(text, sender, typing = false) {
  const msg = document.createElement("div");
  msg.classList.add(sender === "user" ? "user-message" : "bot-message");

  if (typing) {
    msg.classList.add("typing");
    msg.innerHTML = `<span class="dot"></span><span class="dot"></span><span class="dot"></span>`;
  } else {
    msg.innerHTML = linkify(text);
  }

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}


function typeMessage(element, text, speed = 25) {
  const html = linkify(text);

  if (!html.includes("<a")) {
    element.textContent = "";
    let i = 0;
    const interval = setInterval(() => {
      element.textContent += text.charAt(i++);
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return;
  }

  const temp = document.createElement("div");
  temp.innerHTML = html;

  element.innerHTML = "";
  let nodes = Array.from(temp.childNodes);
  let index = 0;

  function typeNextNode() {
    if (index >= nodes.length) return;

    const node = nodes[index];

    if (node.nodeType === Node.TEXT_NODE) {
      let i = 0;
      const text = node.textContent;
      const span = document.createElement("span");
      element.appendChild(span);

      const interval = setInterval(() => {
        span.textContent += text.charAt(i++);
        if (i >= text.length) {
          clearInterval(interval);
          index++;
          typeNextNode();
        }
      }, speed);

    } 
    else {
      element.appendChild(node.cloneNode(true));
      index++;
      typeNextNode();
    }
  }

  typeNextNode();
}



async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  addMessage(message, "user");
  userInput.value = "";

  const typingMsg = addMessage("", "bot", true);

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    chatBox.removeChild(typingMsg);

    if (data.success && data.replies.length) {
      data.replies.forEach(reply => {
        const msg = addMessage("", "bot");
        typeMessage(msg, reply);
      });
    } else {
      typeMessage(addMessage("", "bot"), "متأسفم، پاسخی پیدا نکردم 😅");
    }
  } catch {
    chatBox.removeChild(typingMsg);
    typeMessage(addMessage("", "bot"), "خطا در ارتباط با سرور 😔");
  }
}

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});

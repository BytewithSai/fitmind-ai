// ================================
// FITMIND AI — FRONTEND LOGIC
// ================================

const SESSION_ID = 'session_' + Math.random().toString(36).substr(2, 9);
const BACKEND_URL = 'https://fitmind-ai-backend-ntj7.onrender.com';

const messagesArea = document.getElementById('messagesArea');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const typingIndicator = document.getElementById('typingIndicator');

// ================================
// MEMORY — Store conversation here
// ================================
// This array keeps ALL messages of this session
// so we can send history to backend every time
let conversationHistory = [];

async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;
  if (sendBtn.disabled) return;

  addMessage(message, 'user');
  userInput.value = '';
  autoResize(userInput);
  sendBtn.disabled = true;
  showTyping();

  try {
    const response = await fetch(`${BACKEND_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: message,
        sessionId: SESSION_ID,
        // Send full history with every message
        history: conversationHistory
      })
    });

    const data = await response.json();
    hideTyping();
    addMessage(data.reply, 'bot');

// Save this exchange to local memory
conversationHistory.push(
  { role: 'user', text: message },
  { role: 'model', text: data.reply }
);

  } catch (error) {
    hideTyping();
    addMessage("Sorry, I'm having connection issues. Please make sure the server is running!", 'bot');
    console.error('Error:', error);
  }

  sendBtn.disabled = false;
  userInput.focus();
}

function addMessage(text, sender) {
  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message');
  messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');

  const avatar = sender === 'user' ? '🧑' : '💪';
  const formattedText = formatMessage(text);

  messageDiv.innerHTML = `
    <div class="message-avatar">${avatar}</div>
    <div class="message-content">
      <div class="message-bubble">${formattedText}</div>
      <div class="message-time">${getTime()}</div>
    </div>
  `;

  messagesArea.appendChild(messageDiv);
  scrollToBottom();
}

function formatMessage(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/^\* (.+)$/gm, '• $1')
    .split('\n\n')
    .map(para => `<p>${para.replace(/\n/g, '<br>')}</p>`)
    .join('');
}

function sendQuickMessage(message) {
  userInput.value = message;
  sendMessage();
}

function showTyping() {
  typingIndicator.classList.add('visible');
  scrollToBottom();
}

function hideTyping() {
  typingIndicator.classList.remove('visible');
}

function scrollToBottom() {
  setTimeout(() => {
    messagesArea.scrollTop = messagesArea.scrollHeight;
  }, 50);
}

function clearChat() {
  const messages = messagesArea.querySelectorAll('.message');
  messages.forEach((msg, index) => {
    if (index !== 0) msg.remove();
  });
  // Also clear memory when chat is cleared
  conversationHistory = [];
}

function getTime() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });
}

function handleKeyDown(event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
}

function autoResize(textarea) {
  textarea.style.height = 'auto';
  textarea.style.height = textarea.scrollHeight + 'px';
}
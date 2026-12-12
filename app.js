const form = document.getElementById('chatForm');
const input = document.getElementById('messageInput');
const messages = document.getElementById('messages');
const welcome = document.getElementById('welcome');
const sendButton = document.getElementById('sendButton');
const sidebar = document.querySelector('.sidebar');

// بعداً آدرس سرور امن خودت را اینجا تنظیم می‌کنیم.
// کلید API را هرگز در این فایل یا در سایت عمومی قرار نده.
const API_URL =
  'https://ali-ai-brain.1alif02191190.workers.dev';

function addMessage(text, who) {
  const row = document.createElement('div');
  row.className = `message ${who}`;
  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = who === 'user' ? 'YOU' : 'AI';
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;
  row.append(avatar, bubble);
  messages.appendChild(row);
  row.scrollIntoView({ behavior: 'smooth', block: 'end' });
}

async function sendMessage(text) {
  const clean = text.trim();
  if (!clean) return;
  welcome.hidden = true;
  addMessage(clean, 'user');
  input.value = '';
  input.style.height = 'auto';

  if (!API_URL) {
    addMessage('این نسخه فعلاً رابط اولیه ALI AI است و هنوز به مدل هوش مصنوعی وصل نشده. قدم بعدی، ساخت یک سرور امن و اتصال مدل AI است؛ کلید دسترسی را داخل سایت عمومی قرار نمی‌دهیم.', 'assistant');
    return;
  }

  sendButton.disabled = true;
  const waiting = document.createElement('div');
  waiting.className = 'message assistant';
  waiting.innerHTML = '<div class="avatar">AI</div><div class="bubble">در حال فکر کردن…</div>';
  messages.appendChild(waiting);

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: clean })
    });
    if (!response.ok) throw new Error('پاسخ سرور ناموفق بود');
    const data = await response.json();
    waiting.remove();
    addMessage(data.reply || 'پاسخی دریافت نشد.', 'assistant');
  } catch (error) {
    waiting.remove();
    addMessage('اتصال به سرویس هوش مصنوعی برقرار نشد. تنظیمات سرور را بررسی کن.', 'assistant');
  } finally {
    sendButton.disabled = false;
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  sendMessage(input.value);
});
input.addEventListener('input', () => {
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, 150) + 'px';
});
document.querySelectorAll('.suggestion').forEach(button => {
  button.addEventListener('click', () => sendMessage(button.dataset.prompt));
});
document.getElementById('newChat').addEventListener('click', () => {
  messages.replaceChildren();
  welcome.hidden = false;
  input.focus();
  sidebar.classList.remove('open');
});
document.getElementById('menuButton').addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

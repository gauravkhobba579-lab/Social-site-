
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

const materials = [];

function showMaterials() {
  const container = document.getElementById("materials");
  const classValue = document.getElementById("classFilter").value;
  const medium = document.getElementById("mediumFilter").value;
  const subject = document.getElementById("subjectFilter").value;
  const search = document.getElementById("searchInput").value.toLowerCase();

  const filtered = materials.filter(item =>
    (!classValue || item.classNo === classValue) &&
    (!medium || item.medium === medium) &&
    (!subject || item.subject === subject) &&
    (item.title.toLowerCase().includes(search))
  );

  if (!filtered.length) {
    container.innerHTML = '<p class="muted">अभी इस खोज के लिए सामग्री उपलब्ध नहीं है।</p>';
    return;
  }

  container.innerHTML = filtered.map(item => `
    <article class="material-card">
      <h3>${escapeHTML(item.title)}</h3>
      <p>कक्षा ${escapeHTML(item.classNo)} · ${escapeHTML(item.medium)}</p>
      <p>${escapeHTML(item.subject)}</p>
      <a href="${safeURL(item.url)}" target="_blank" rel="noopener">सामग्री खोलें</a>
    </article>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);
}

function safeURL(value) {
  try {
    const url = new URL(value, location.href);
    return ["https:", "http:"].includes(url.protocol) ? escapeHTML(url.href) : "#";
  } catch {
    return "#";
  }
}

["classFilter","mediumFilter","subjectFilter","searchInput"].forEach(id => {
  document.getElementById(id).addEventListener("input", showMaterials);
});

document.getElementById("aiForm").addEventListener("submit", async event => {
  event.preventDefault();
  const input = document.getElementById("aiQuestion");
  const question = input.value.trim();
  if (!question) return;

  const chatBox = document.getElementById("chatBox");
  const userMessage = document.createElement("p");
  userMessage.className = "user-msg";
  userMessage.textContent = question;
  chatBox.appendChild(userMessage);

  const reply = document.createElement("p");
  reply.className = "bot-msg";
  reply.textContent = "AI अभी सक्रिय नहीं है। इसे सुरक्षित Backend और AI API से जोड़ना बाकी है।";
  chatBox.appendChild(reply);

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(console.error);
  });
}

showMaterials();

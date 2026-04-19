// ===== Elements =====
const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const preview = document.getElementById("preview");
const codeBlock = document.getElementById("code");
const copyBtn = document.getElementById("copyBtn");
const closeBtn = document.getElementById("closeBtn");

// ===== Data (Scalable) =====
const themes = [
  { id: "WD-001", gradient: "linear-gradient(45deg, #ff9a9e, #fad0c4)" },
  { id: "WD-002", gradient: "linear-gradient(45deg, #a18cd1, #fbc2eb)" },
  { id: "WD-003", gradient: "linear-gradient(45deg, #f6d365, #fda085)" },
  { id: "WD-004", gradient: "linear-gradient(45deg, #84fab0, #8fd3f4)" },
  { id: "WD-005", gradient: "linear-gradient(45deg, #fccb90, #d57eeb)" },
];

// ===== Render Cards =====
themes.forEach((theme, index) => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.style.background = theme.gradient;
  card.dataset.index = index;

  gallery.appendChild(card);
});

// ===== Open Lightbox (Event Delegation) =====
gallery.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;

  const theme = themes[card.dataset.index];

  // Preview gradient
  preview.style.background = theme.gradient;

  // Display text (UI)
  codeBlock.textContent = `Theme Code: ${theme.id}`;

  // Store actual code (DATA)
  codeBlock.dataset.code = theme.id;

  lightbox.classList.add("show");
});

// ===== Copy Theme Code =====
copyBtn.addEventListener("click", async () => {
  const code = codeBlock.dataset.code;

  try {
    await navigator.clipboard.writeText(code);
    copyBtn.textContent = "Copied!";
  } catch (err) {
    fallbackCopy(code);
  }
});

// ===== Fallback Copy =====
function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  document.body.appendChild(textarea);
  textarea.select();

  document.execCommand("copy");

  document.body.removeChild(textarea);

  copyBtn.textContent = "Copied!";
}

// ===== Close Lightbox =====
closeBtn.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

function closeLightbox() {
  lightbox.classList.remove("show");
  copyBtn.textContent = "Copy";
}

// Ensure Puter SDK is present
(function ensurePuterSDK() {
  if (!window.puter || !window.puter.ai) {
    const sdk = document.createElement("script");
    sdk.src = "https://js.puter.com/v2/";
    document.head.appendChild(sdk);
  }
})();

let isGenerating = false;

// Open/close panel used by all occasion pages
function openAI() {
  const panel = document.getElementById('aiPanel');
  const overlay = document.getElementById('aiOverlay');
  if (!panel || !overlay) return;
  panel.style.transform = 'translateX(0)';
  overlay.classList.remove('hidden');
  overlay.onclick = closeAI;
}

function closeAI() {
  const panel = document.getElementById('aiPanel');
  const overlay = document.getElementById('aiOverlay');
  if (!panel || !overlay) return;
  panel.style.transform = 'translateX(100%)';
  overlay.classList.add('hidden');
  overlay.onclick = null;
}

// AI generation
async function generateTemplate() {
  if (isGenerating) return;
  isGenerating = true;

  const input = document.getElementById("themeInput");
  const chatArea = document.getElementById("chatArea");
  if (!input || !chatArea) { isGenerating = false; return; }

  const userText = input.value.trim();
  if (!userText) { isGenerating = false; return; }

  // User bubble
  const userMsg = document.createElement("div");
  userMsg.className = "flex justify-end";
  userMsg.innerHTML = `<div class="bg-[#ee643e] text-white px-5 py-3 rounded-lg max-w-[70%]">${escapeHTML(userText)}</div>`;
  chatArea.appendChild(userMsg);
  input.value = "";

  // AI bubble
  const aiMsg = document.createElement("div");
  aiMsg.className = "flex justify-start";
  const bubble = document.createElement("div");
  bubble.className = "bg-gray-100 text-gray-800 px-5 py-3 rounded-lg max-w-[70%]";
  bubble.innerHTML = "⏳ Generating...";
  aiMsg.appendChild(bubble);
  chatArea.appendChild(aiMsg);

  try {
    // Text
    const response = await puter.ai.chat(
      `Create a short template for: ${userText}`,
      { model: "gpt-5-nano", stream: true }
    );
    let result = "";
    for await (const part of response) {
      result += part?.text || "";
      bubble.innerHTML = result.replaceAll("\n", "<br>");
    }

    // Image
    bubble.innerHTML += "<br>🖼 Generating image...";
    const image = await puter.ai.txt2img(`${userText} setup`, false);
    image.classList.add("rounded-lg", "shadow", "mt-4");
    bubble.appendChild(image);

    // Actions
    bubble.appendChild(makeImageActions(userText));
    // chatArea.appendChild(makeImageActions(userText));

  } catch (err) {
    bubble.innerHTML = "❌ Failed to generate";
    console.error(err);
  }

  isGenerating = false;
}

function makeImageActions(userText) {
  const div = document.createElement("div");
  div.className = "flex justify-between items-center px-2 mt-4";
  div.innerHTML = `
    <button onclick="addToCart('${encodeURIComponent(userText)}')" 
      class="bg-[#ee643e] text-white px-4 py-2 rounded hover:bg-orange-600 text-sm font-semibold">
      Add to Cart
    </button>
    <button onclick="addToWishlist('${encodeURIComponent(userText)}')" 
      class="text-[#ee643e] text-xl hover:text-orange-600">❤️</button>
  `;
  return div;
}


// Backend calls (shared across all pages)
function addToCart(itemTextEnc) {
  const itemText = decodeURIComponent(itemTextEnc);
  fetch("http://localhost:5000/api/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ item: itemText, source: "ai-builder" })
  });
}

function addToWishlist(itemTextEnc) {
  const itemText = decodeURIComponent(itemTextEnc);
  fetch("http://localhost:5000/api/wishlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ item: itemText, source: "ai-builder" })
  });
}

// Static templates helpers to avoid duplication across occasion pages
function addStaticToCart(itemName) {
  fetch("http://localhost:5000/api/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ item: itemName, source: "static-template" })
  });
}
function addStaticToWishlist(itemName) {
  fetch("http://localhost:5000/api/wishlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ item: itemName, source: "static-template" })
  });
}

// Helpers
function escapeHTML(str) {
  return str.replace(/[&<>"']/g, s => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[s]));
}

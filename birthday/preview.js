let previewImages = [];
let currentIndex = 0;

// Define image sets for different occasions
const previewSets = {
  birthday: [
    "../images/b1.jpg"
    // "../images/b2.jpg",
    // "../images/b3.jpg"
  ],
  // later you can add graduation, babyshower, etc.
  // graduation: ["../images/g1.jpg","../images/g2.jpg"],
  // babyshower: ["../images/bs1.jpg","../images/bs2.jpg"]
};

function openPreviewSet(setName, index=0) {
  if (!previewSets[setName]) return;
  previewImages = previewSets[setName];
  currentIndex = index;
  renderThumbs();
  setPreview(currentIndex);
  document.getElementById('previewModal').classList.remove('hidden');
  document.addEventListener('keydown', handleArrowKeys);
}

function renderThumbs() {
  const thumbsContainer = document.getElementById('previewThumbs');
  thumbsContainer.innerHTML = "";
  previewImages.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    img.className = "w-24 h-24 object-cover rounded cursor-pointer border-2";
    img.onclick = () => setPreview(i);
    thumbsContainer.appendChild(img);
  });
}

function setPreview(index) {
  currentIndex = index;
  document.getElementById('mainPreview').src = previewImages[index];
  const thumbs = document.querySelectorAll('#previewThumbs img');
  thumbs.forEach((img, i) => {
    img.classList.toggle('border-orange-500', i === index);
  });
}

function nextImage() {
  currentIndex = (currentIndex + 1) % previewImages.length;
  setPreview(currentIndex);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + previewImages.length) % previewImages.length;
  setPreview(currentIndex);
}

function handleArrowKeys(e) {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextImage();
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevImage();
  else if (e.key === 'Escape') closePreview();
}

function closePreview() {
  document.getElementById('previewModal').classList.add('hidden');
  document.removeEventListener('keydown', handleArrowKeys);
}
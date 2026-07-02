const fields = [
  "characterName",
  "stylePreset",
  "hair",
  "eyes",
  "outfit",
  "accessory",
  "mood",
  "pose",
  "background",
  "seed",
  "extraDetails"
];

const options = {
  stylePreset: ["Magical sticker", "Fantasy game avatar", "Cozy cottagecore chibi", "Gothic cute chibi", "Pastel kawaii sticker", "Cyber magical chibi"],
  hair: ["Long wavy brown hair", "Short messy black hair", "Curly silver hair", "Twin buns with pastel streaks", "Long burgundy hair fading to lilac", "Braided blonde hair"],
  eyes: ["Purple expressive eyes", "Bright blue sparkling eyes", "Emerald green eyes", "Golden mischievous eyes", "Soft brown eyes", "One blue eye and one violet eye"],
  outfit: ["Sparkly black magical dress", "Oversized cozy hoodie and boots", "Tiny wizard robe with star details", "Gothic lace outfit with silver accents", "Pirate-inspired fantasy outfit", "Cyberpunk jacket with glowing trim"],
  accessory: ["Cat-shaped fluffy black ears", "Tiny wand with sparkles", "Round glasses", "Small dragon companion", "Moon hairclip", "Mini potion bottle"],
  mood: ["Playful and excited", "Shy and sweet", "Mischievous grin", "Sleepy but cute", "Confident and magical", "Happy with pleading eyes"],
  pose: ["Ready to cast a spell", "Holding a bouquet", "Holding a glowing lantern", "Waving with one hand", "Floating with magical sparkles", "Hugging a plushie"],
  background: ["Transparent background", "Soft magical sparkle background", "Simple pastel circle behind character", "Moonlit fantasy background", "Clean white sticker background", "Purple starry background"]
};

const el = (id) => document.getElementById(id);

const promptOutput = el("promptOutput");
const approvalCheck = el("approvalCheck");
const approvalStatus = el("approvalStatus");
const copyBtn = el("copyBtn");
const referenceImageInput = el("referenceImage");
const referencePreview = el("referencePreview");
const referenceImageStatus = el("referenceImageStatus");
const clearReferenceBtn = el("clearReferenceBtn");

let referenceImageName = "";

function getRandomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function getFormData() {
  return fields.reduce((data, field) => {
    data[field] = el(field)?.value.trim() || "";
    return data;
  }, {});
}

function buildPrompt() {
  const data = getFormData();
  const nameLine = data.characterName ? `Character name: ${data.characterName}` : "Character name: unnamed original character";
  const seedLine = data.seed ? `Requested seed for seed-based tools: ${data.seed}` : "Requested seed for seed-based tools: none";
  const referenceLine = referenceImageName
    ? `Reference image: ${referenceImageName}. Use the attached reference image as inspiration for the character's general look, color palette, outfit details, and mood. Do not copy it exactly; transform it into an original chibi sticker.`
    : "Reference image: none provided.";
  const extraLine = data.extraDetails ? data.extraDetails : "No extra details provided.";

  return `Create a cute chibi character sticker with a large head, small body, expressive eyes, soft clean line art, polished digital illustration style, full body, and clean sticker-like edges.

${nameLine}
Style preset: ${data.stylePreset || "Magical sticker"}
Hair: ${data.hair || "Member-selected hair"}
Eyes: ${data.eyes || "Member-selected eyes"}
Outfit: ${data.outfit || "Member-selected outfit"}
Accessory: ${data.accessory || "Member-selected accessory"}
Mood: ${data.mood || "Cute and expressive"}
Pose: ${data.pose || "Standing in a cute chibi pose"}
Background: ${data.background || "Transparent background"}
${referenceLine}
Extra details: ${extraLine}
${seedLine}

Style rules:
- adorable chibi proportions
- clean sticker edges
- high detail
- no text
- no watermark
- no extra characters
- suitable for a Discord server sticker, avatar, or gallery post
- keep the character original and do not copy a copyrighted character exactly`.trim();
}

function updatePrompt() {
  promptOutput.value = buildPrompt();
  approvalCheck.checked = false;
  updateApprovalState();
}

function updateApprovalState() {
  const approved = approvalCheck.checked;
  copyBtn.disabled = !approved;
  approvalStatus.textContent = approved ? "Prompt approved. You can copy it now." : "Prompt not approved yet.";
}

function handleReferenceImageUpload(event) {
  const file = event.target.files?.[0];

  if (!file) {
    clearReferenceImage();
    return;
  }

  const allowedTypes = ["image/png", "image/jpeg", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    referenceImageInput.value = "";
    referenceImageStatus.textContent = "Please choose a PNG, JPG, or WebP image.";
    referencePreview.classList.add("hidden");
    referencePreview.removeAttribute("src");
    referenceImageName = "";
    clearReferenceBtn.disabled = true;
    updatePrompt();
    return;
  }

  const maxSizeMb = 8;
  if (file.size > maxSizeMb * 1024 * 1024) {
    referenceImageInput.value = "";
    referenceImageStatus.textContent = `Please choose an image under ${maxSizeMb} MB.`;
    referencePreview.classList.add("hidden");
    referencePreview.removeAttribute("src");
    referenceImageName = "";
    clearReferenceBtn.disabled = true;
    updatePrompt();
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    referenceImageName = file.name;
    referencePreview.src = reader.result;
    referencePreview.classList.remove("hidden");
    referenceImageStatus.textContent = `Reference selected: ${file.name}`;
    clearReferenceBtn.disabled = false;
    updatePrompt();
  };
  reader.readAsDataURL(file);
}

function clearReferenceImage() {
  referenceImageName = "";
  referenceImageInput.value = "";
  referencePreview.classList.add("hidden");
  referencePreview.removeAttribute("src");
  referenceImageStatus.textContent = "No reference image selected.";
  clearReferenceBtn.disabled = true;
  updatePrompt();
}

function randomizeProfile() {
  el("stylePreset").value = getRandomItem(options.stylePreset);
  el("hair").value = getRandomItem(options.hair);
  el("eyes").value = getRandomItem(options.eyes);
  el("outfit").value = getRandomItem(options.outfit);
  el("accessory").value = getRandomItem(options.accessory);
  el("mood").value = getRandomItem(options.mood);
  el("pose").value = getRandomItem(options.pose);
  el("background").value = getRandomItem(options.background);
  el("seed").value = Math.floor(Math.random() * 2147483647);
  updatePrompt();
}

async function copyPrompt() {
  try {
    await navigator.clipboard.writeText(promptOutput.value);
    approvalStatus.textContent = "Approved prompt copied to clipboard.";
  } catch (error) {
    approvalStatus.textContent = "Copy failed. Select the prompt text and copy manually.";
  }
}

function downloadPrompt() {
  const data = getFormData();
  const fileNameBase = data.characterName ? data.characterName.toLowerCase().replace(/[^a-z0-9]+/g, "-") : "chibi-prompt";
  const blob = new Blob([promptOutput.value], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${fileNameBase}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function saveProfile() {
  localStorage.setItem("chibiStickerProfile", JSON.stringify(getFormData()));
  approvalStatus.textContent = "Profile saved in this browser. Reference images are not saved.";
}

function loadProfile() {
  const saved = localStorage.getItem("chibiStickerProfile");
  if (!saved) {
    approvalStatus.textContent = "No saved profile found in this browser.";
    return;
  }

  const data = JSON.parse(saved);
  fields.forEach((field) => {
    if (el(field)) el(field).value = data[field] || "";
  });
  updatePrompt();
  approvalStatus.textContent = "Saved profile loaded.";
}

fields.forEach((field) => {
  el(field)?.addEventListener("input", updatePrompt);
});

el("characterForm").addEventListener("reset", () => {
  setTimeout(() => {
    referenceImageName = "";
    referencePreview.classList.add("hidden");
    referencePreview.removeAttribute("src");
    referenceImageStatus.textContent = "No reference image selected.";
    clearReferenceBtn.disabled = true;
    updatePrompt();
  }, 0);
});

approvalCheck.addEventListener("change", updateApprovalState);
el("randomizeBtn").addEventListener("click", randomizeProfile);
el("copyBtn").addEventListener("click", copyPrompt);
el("downloadBtn").addEventListener("click", downloadPrompt);
el("saveBtn").addEventListener("click", saveProfile);
el("loadBtn").addEventListener("click", loadProfile);
referenceImageInput.addEventListener("change", handleReferenceImageUpload);
clearReferenceBtn.addEventListener("click", clearReferenceImage);

updatePrompt();

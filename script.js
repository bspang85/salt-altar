// Progress system
const progress = parseInt(localStorage.getItem("saltAltarProgress") || "1");

// Buttons
const level1Btn = document.getElementById("level1Btn");
const level2Btn = document.getElementById("level2Btn");
const level3Btn = document.getElementById("level3Btn");
const level4Btn = document.getElementById("level4Btn");
const level5Btn = document.getElementById("level5Btn");
const level6Btn = document.getElementById("level6Btn");

// Unlock logic
if (progress >= 2 && level2Btn) {
  level2Btn.disabled = false;
  level2Btn.classList.remove("locked");
  level2Btn.classList.add("unlocked");
}

if (progress >= 3 && level3Btn) {
  level3Btn.disabled = false;
  level3Btn.classList.remove("locked");
  level3Btn.classList.add("unlocked");
}

if (progress >= 4 && level4Btn) {
  level4Btn.disabled = false;
  level4Btn.classList.remove("locked");
  level4Btn.classList.add("unlocked");
}

if (progress >= 5 && level5Btn) {
  level5Btn.disabled = false;
  level5Btn.classList.remove("locked");
  level5Btn.classList.add("unlocked");
}

if (progress >= 6 && level6Btn) {
  level6Btn.disabled = false;
  level6Btn.classList.remove("locked");
  level6Btn.classList.add("unlocked");
}

// Navigation
if (level1Btn) {
  level1Btn.onclick = () => window.location.href = "level1.html";
}

if (level2Btn) {
  level2Btn.onclick = () => {
    if (!level2Btn.disabled) {
      window.location.href = "level2.html";
    }
  };
}

if (level3Btn) {
  level3Btn.onclick = () => {
    if (!level3Btn.disabled) {
      window.location.href = "level3.html";
    }
  };
}

if (level4Btn) {
  level4Btn.onclick = () => {
    if (!level4Btn.disabled) {
      window.location.href = "level4.html";
    }
  };
}

if (level5Btn) {
  level5Btn.onclick = () => {
    if (!level5Btn.disabled) {
      window.location.href = "level5.html";
    }
  };
}

if (level6Btn) {
  level6Btn.onclick = () => {
    if (!level6Btn.disabled) {
      window.location.href = "level6.html";
    }
  };
}
const DEFAULT_CONFIG = {
  presets: [1, 1.25, 1.5, 1.75, 2, 2.25, 2.5],
  keybinds: {
    "a": 3.0,
    "q": 1.75,
    "r": 1.0,
    "z": 8.0
  }
};

let config = {
  presets: [...DEFAULT_CONFIG.presets],
  keybinds: { ...DEFAULT_CONFIG.keybinds }
};

function getVideo() {
  return document.querySelector("video");
}

function setSpeed(rate) {
  const video = getVideo();
  const clamped = Math.min(16, Math.max(0.1, parseFloat(rate)));
  if (video) video.playbackRate = clamped;

  const label = document.getElementById("speeder-current");
  const slider = document.getElementById("speeder-slider");
  if (label) label.textContent = `${clamped.toFixed(2)}x`;
  if (slider) slider.value = clamped;
}

function renderPresets() {
  const container = document.getElementById("speeder-presets");
  if (!container) return;
  container.innerHTML = "";

  config.presets.forEach((val) => {
    const btn = document.createElement("button");
    btn.className = "speeder-btn";
    btn.textContent = val;
    btn.title = "Clique: aplicar | Botao direito: remover";
    btn.onclick = () => setSpeed(val);
    btn.oncontextmenu = (e) => {
      e.preventDefault();
      config.presets = config.presets.filter((item) => item !== val);
      saveConfig();
      renderPresets();
    };
    container.appendChild(btn);
  });

  const addBtn = document.createElement("button");
  addBtn.className = "speeder-btn speeder-btn-add";
  addBtn.textContent = "+";
  addBtn.title = "Adicionar velocidade personalizada";
  addBtn.onclick = () => {
    const input = prompt("Digite a nova velocidade (entre 0.1 e 16):", "3");
    const num = parseFloat(input);
    if (!isNaN(num) && num >= 0.1 && num <= 16 && !config.presets.includes(num)) {
      config.presets.push(num);
      config.presets.sort((a, b) => a - b);
      saveConfig();
      renderPresets();
    }
  };
  container.appendChild(addBtn);
}

function saveConfig() {
  chrome.storage.local.set({ speederConfig: config });
}

function injectUI() {
  if (document.getElementById("speeder-panel")) return;

  const panel = document.createElement("div");
  panel.id = "speeder-panel";
  panel.innerHTML = `
    <div class="speeder-header" id="speeder-current">1.00x</div>
    <div class="speeder-slider-row">
      <span>0.1x</span>
      <input type="range" id="speeder-slider" min="0.1" max="16" step="0.05" value="1">
      <span>16x</span>
    </div>
    <div class="speeder-presets" id="speeder-presets"></div>
  `;
  document.body.appendChild(panel);

  document.getElementById("speeder-slider").addEventListener("input", (e) => setSpeed(e.target.value));
  renderPresets();
}

document.addEventListener("keydown", (e) => {
  const tag = e.target.tagName.toLowerCase();
  if (tag === "input" || tag === "textarea" || e.target.isContentEditable) return;

  const key = e.key.toLowerCase();

  if (config.keybinds[key] !== undefined) {
    e.preventDefault();
    setSpeed(config.keybinds[key]);
    return;
  }

  const video = getVideo();
  if (!video) return;

  if (key === "d") setSpeed(video.playbackRate + 0.25);
  if (key === "s") setSpeed(video.playbackRate - 0.25);
  if (key === "v") {
    const panel = document.getElementById("speeder-panel");
    if (panel) panel.style.display = panel.style.display === "none" ? "block" : "none";
  }
});

chrome.storage.local.get(["speederConfig"], (res) => {
  if (res.speederConfig) {
    config.presets = res.speederConfig.presets || DEFAULT_CONFIG.presets;
    config.keybinds = { ...DEFAULT_CONFIG.keybinds, ...res.speederConfig.keybinds };
    saveConfig();
  }
  injectUI();
});
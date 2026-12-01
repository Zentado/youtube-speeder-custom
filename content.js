const DEFAULT_CONFIG = {
  presets: [1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 8],
  shortcuts: [
    { key: "a", action: "set", value: 3.0 },
    { key: "z", action: "set", value: 8.0 },
    { key: "q", action: "set", value: 1.75 },
    { key: "r", action: "set", value: 1.0 },
    { key: "d", action: "inc", value: 0.25 },
    { key: "s", action: "dec", value: 0.25 },
    { key: "v", action: "toggle", value: 0 }
  ],
  position: {
    mode: "preset",
    preset: "top-right",
    left: null,
    top: null
  },
  scale: 1.0
};

let config = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
let editingIndex = null;

// Estado para alternância (toggle) dos atalhos de velocidade
let activeToggleKey = null;
let previousSpeedBeforeToggle = 1.0;

function getVideo() {
  return document.querySelector("video");
}

function setSpeed(rate, fromToggleShortcut = false) {
  const video = getVideo();
  const clamped = Math.min(16, Math.max(0.1, parseFloat(rate)));
  if (video) video.playbackRate = clamped;

  // Se a velocidade foi alterada manualmente (botão, slider, D/S), limpa o estado de toggle
  if (!fromToggleShortcut) {
    activeToggleKey = null;
  }

  const label = document.getElementById("speeder-current");
  const slider = document.getElementById("speeder-slider");
  if (label) label.textContent = `${clamped.toFixed(2)}x`;
  if (slider) slider.value = clamped;
}

function saveConfig() {
  chrome.storage.local.set({ speederConfigV2: config });
}

function getActionDescription(item) {
  if (item.action === "set") return `Alterna para ${Number(item.value).toFixed(2)}x (2º toque volta ao anterior)`;
  if (item.action === "inc") return `Aumenta a velocidade em +${item.value}x`;
  if (item.action === "dec") return `Diminui a velocidade em -${item.value}x`;
  if (item.action === "toggle") return `Mostra ou oculta a barra flutuante`;
  return "";
}

/* ---------------- POSICIONAMENTO, ARRASTAR & ESCALA PROPORCIONAL ---------------- */

function applyPanelTransformAndPosition() {
  const panel = document.getElementById("speeder-panel");
  if (!panel) return;

  const pos = config.position || DEFAULT_CONFIG.position;
  const scale = config.scale || 1.0;

  panel.style.top = "auto";
  panel.style.bottom = "auto";
  panel.style.left = "auto";
  panel.style.right = "auto";

  if (pos.mode === "custom" && pos.left !== null && pos.top !== null) {
    panel.style.transformOrigin = "top left";
    panel.style.transform = `scale(${scale})`;

    const scaledW = panel.offsetWidth * scale;
    const scaledH = panel.offsetHeight * scale;
    const maxLeft = Math.max(0, window.innerWidth - scaledW);
    const maxTop = Math.max(0, window.innerHeight - scaledH);

    panel.style.left = `${Math.min(Math.max(0, pos.left), maxLeft)}px`;
    panel.style.top = `${Math.min(Math.max(0, pos.top), maxTop)}px`;
    return;
  }

  switch (pos.preset) {
    case "top-left":
      panel.style.transformOrigin = "top left";
      panel.style.transform = `scale(${scale})`;
      panel.style.top = "70px";
      panel.style.left = "24px";
      break;
    case "top-center":
      panel.style.transformOrigin = "top center";
      panel.style.transform = `translateX(-50%) scale(${scale})`;
      panel.style.top = "70px";
      panel.style.left = "50%";
      break;
    case "bottom-left":
      panel.style.transformOrigin = "bottom left";
      panel.style.transform = `scale(${scale})`;
      panel.style.bottom = "75px";
      panel.style.left = "24px";
      break;
    case "bottom-center":
      panel.style.transformOrigin = "bottom center";
      panel.style.transform = `translateX(-50%) scale(${scale})`;
      panel.style.bottom = "75px";
      panel.style.left = "50%";
      break;
    case "bottom-right":
      panel.style.transformOrigin = "bottom right";
      panel.style.transform = `scale(${scale})`;
      panel.style.bottom = "75px";
      panel.style.right = "24px";
      break;
    case "top-right":
    default:
      panel.style.transformOrigin = "top right";
      panel.style.transform = `scale(${scale})`;
      panel.style.top = "70px";
      panel.style.right = "24px";
      break;
  }
}

function updatePresetButtonsUI() {
  const activePreset = config.position?.mode === "preset" ? config.position.preset : null;
  document.querySelectorAll(".speeder-pos-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-pos") === activePreset);
  });
}

function makePanelDraggable(panel, handle) {
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  handle.addEventListener("mousedown", (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;
    isDragging = true;

    const rect = panel.getBoundingClientRect();
    const scale = config.scale || 1.0;
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    panel.style.transformOrigin = "top left";
    panel.style.transform = `scale(${scale})`;
    panel.style.right = "auto";
    panel.style.bottom = "auto";
    panel.style.left = `${rect.left}px`;
    panel.style.top = `${rect.top}px`;

    e.preventDefault();
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const scale = config.scale || 1.0;
    const maxLeft = Math.max(0, window.innerWidth - panel.offsetWidth * scale);
    const maxTop = Math.max(0, window.innerHeight - panel.offsetHeight * scale);

    const newLeft = Math.min(Math.max(0, e.clientX - offsetX), maxLeft);
    const newTop = Math.min(Math.max(0, e.clientY - offsetY), maxTop);

    panel.style.left = `${newLeft}px`;
    panel.style.top = `${newTop}px`;
  });

  document.addEventListener("mouseup", () => {
    if (!isDragging) return;
    isDragging = false;

    const rect = panel.getBoundingClientRect();
    config.position = {
      mode: "custom",
      preset: null,
      left: Math.round(rect.left),
      top: Math.round(rect.top)
    };
    saveConfig();
    updatePresetButtonsUI();
  });
}

function makePanelResizable(panel, handle) {
  let isResizing = false;
  let startX = 0;
  let startY = 0;
  let startScale = 1.0;
  let anchorLeft = 0;
  let anchorTop = 0;

  handle.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    isResizing = true;
    startX = e.clientX;
    startY = e.clientY;
    startScale = config.scale || 1.0;

    const rect = panel.getBoundingClientRect();
    anchorLeft = rect.left;
    anchorTop = rect.top;

    panel.style.transformOrigin = "top left";
    panel.style.right = "auto";
    panel.style.bottom = "auto";
    panel.style.left = `${anchorLeft}px`;
    panel.style.top = `${anchorTop}px`;
    panel.style.transform = `scale(${startScale})`;

    e.preventDefault();
    e.stopPropagation();
  });

  document.addEventListener("mousemove", (e) => {
    if (!isResizing) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const baseW = panel.offsetWidth;
    const baseH = panel.offsetHeight;

    const scaleDelta = ((dx / baseW) + (dy / baseH)) / 2;
    let newScale = Math.min(2.0, Math.max(0.6, startScale + scaleDelta));

    const maxScaleW = (window.innerWidth - anchorLeft) / baseW;
    const maxScaleH = (window.innerHeight - anchorTop) / baseH;
    newScale = Math.min(newScale, maxScaleW, maxScaleH);
    newScale = Math.max(0.6, Number(newScale.toFixed(2)));

    config.scale = newScale;
    panel.style.transform = `scale(${newScale})`;
  });

  document.addEventListener("mouseup", () => {
    if (!isResizing) return;
    isResizing = false;

    if (config.position?.mode === "custom") {
      config.position.left = Math.round(anchorLeft);
      config.position.top = Math.round(anchorTop);
    }
    applyPanelTransformAndPosition();
    saveConfig();
  });
}

window.addEventListener("resize", applyPanelTransformAndPosition);

/* ---------------- MENU DE CONTEXTO (BOTÃO DIREITO) ---------------- */

function hideContextMenu() {
  const menu = document.getElementById("speeder-context-menu");
  if (menu) menu.style.display = "none";
}

function showContextMenu(x, y, presetValue = null) {
  const menu = document.getElementById("speeder-context-menu");
  if (!menu) return;

  menu.innerHTML = "";

  if (presetValue !== null) {
    const removeOpt = document.createElement("div");
    removeOpt.className = "speeder-ctx-item speeder-ctx-danger";
    removeOpt.innerHTML = `<span>🗑️</span> Remover valor <b>${presetValue}x</b>`;
    removeOpt.onclick = () => {
      config.presets = config.presets.filter((v) => v !== presetValue);
      saveConfig();
      renderPresets();
      hideContextMenu();
    };
    menu.appendChild(removeOpt);
  }

  const settingsOpt = document.createElement("div");
  settingsOpt.className = "speeder-ctx-item";
  settingsOpt.innerHTML = `<span>⚙️</span> Configurações`;
  settingsOpt.onclick = () => {
    hideContextMenu();
    openSettingsModal();
  };
  menu.appendChild(settingsOpt);

  menu.style.display = "block";
  const rect = menu.getBoundingClientRect();
  const posX = x + rect.width > window.innerWidth ? window.innerWidth - rect.width - 10 : x;
  const posY = y + rect.height > window.innerHeight ? window.innerHeight - rect.height - 10 : y;
  menu.style.left = `${posX}px`;
  menu.style.top = `${posY}px`;
}

document.addEventListener("click", (e) => {
  if (!e.target.closest("#speeder-context-menu")) {
    hideContextMenu();
  }
});

/* ---------------- RENDERIZAÇÃO DA BARRA FLUTUANTE ---------------- */

function renderPresets() {
  const container = document.getElementById("speeder-presets");
  if (!container) return;
  container.innerHTML = "";

  config.presets.forEach((val) => {
    const btn = document.createElement("button");
    btn.className = "speeder-btn";
    btn.textContent = val;
    btn.title = "Clique esquerdo: aplicar | Clique direito: opções";
    btn.onclick = () => setSpeed(val);
    btn.oncontextmenu = (e) => {
      e.preventDefault();
      e.stopPropagation();
      showContextMenu(e.clientX, e.clientY, val);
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
      applyPanelTransformAndPosition();
    }
  };
  container.appendChild(addBtn);
}

/* ---------------- TELA DE CONFIGURAÇÕES ---------------- */

function renderShortcutsList() {
  const list = document.getElementById("speeder-key-list");
  if (!list) return;
  list.innerHTML = "";

  config.shortcuts.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "speeder-key-item";

    row.innerHTML = `
      <div class="speeder-key-info">
        <span class="speeder-kbd">${item.key.toUpperCase()}</span>
        <span>${getActionDescription(item)}</span>
      </div>
      <div class="speeder-item-actions">
        <button class="speeder-small-btn" data-edit="${index}">Editar</button>
        <button class="speeder-small-btn speeder-del-btn" data-del="${index}">Remover</button>
      </div>
    `;
    list.appendChild(row);
  });

  list.querySelectorAll("[data-edit]").forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.getAttribute("data-edit"));
      const item = config.shortcuts[idx];
      editingIndex = idx;

      document.getElementById("speeder-form-title").textContent = `Editando tecla "${item.key.toUpperCase()}"`;
      document.getElementById("speeder-inp-key").value = item.key.toUpperCase();
      document.getElementById("speeder-inp-action").value = item.action;
      const valInput = document.getElementById("speeder-inp-val");
      valInput.value = item.value;
      valInput.style.display = item.action === "toggle" ? "none" : "block";
      document.getElementById("speeder-save-key-btn").textContent = "Atualizar Atalho";
    };
  });

  list.querySelectorAll("[data-del]").forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.getAttribute("data-del"));
      config.shortcuts.splice(idx, 1);
      saveConfig();
      resetShortcutForm();
      renderShortcutsList();
    };
  });
}

function resetShortcutForm() {
  editingIndex = null;
  document.getElementById("speeder-form-title").textContent = "Adicionar novo atalho";
  document.getElementById("speeder-inp-key").value = "";
  document.getElementById("speeder-inp-action").value = "set";
  const valInput = document.getElementById("speeder-inp-val");
  valInput.value = "2.5";
  valInput.style.display = "block";
  document.getElementById("speeder-save-key-btn").textContent = "Salvar Atalho";
}

function openSettingsModal() {
  const overlay = document.getElementById("speeder-settings-overlay");
  if (!overlay) return;
  resetShortcutForm();
  renderShortcutsList();
  updatePresetButtonsUI();
  overlay.style.display = "flex";
}

function closeSettingsModal() {
  const overlay = document.getElementById("speeder-settings-overlay");
  if (overlay) overlay.style.display = "none";
}

/* ---------------- INJEÇÃO DA INTERFACE NA PÁGINA ---------------- */

function injectUI() {
  if (document.getElementById("speeder-panel")) return;

  const panel = document.createElement("div");
  panel.id = "speeder-panel";
  panel.innerHTML = `
    <div class="speeder-header" id="speeder-drag-handle" title="Arraste para mover pela tela">
      <span id="speeder-current">1.00x</span>
      <button class="speeder-gear-btn" id="speeder-open-settings" title="Configurações">⚙️</button>
    </div>
    <div class="speeder-slider-row">
      <span>0.1x</span>
      <input type="range" id="speeder-slider" min="0.1" max="16" step="0.05" value="1">
      <span>16x</span>
    </div>
    <div class="speeder-presets" id="speeder-presets"></div>
    <div class="speeder-resize-handle" id="speeder-resize-handle" title="Arraste na diagonal para redimensionar"></div>
  `;
  document.body.appendChild(panel);

  makePanelDraggable(panel, document.getElementById("speeder-drag-handle"));
  makePanelResizable(panel, document.getElementById("speeder-resize-handle"));
  renderPresets();
  applyPanelTransformAndPosition();

  panel.oncontextmenu = (e) => {
    e.preventDefault();
    showContextMenu(e.clientX, e.clientY, null);
  };

  document.getElementById("speeder-open-settings").onclick = openSettingsModal;
  document.getElementById("speeder-slider").addEventListener("input", (e) => setSpeed(e.target.value));

  const ctxMenu = document.createElement("div");
  ctxMenu.id = "speeder-context-menu";
  document.body.appendChild(ctxMenu);

  const overlay = document.createElement("div");
  overlay.id = "speeder-settings-overlay";
  overlay.innerHTML = `
    <div class="speeder-modal">
      <div class="speeder-modal-header">
        <h3>⚙️ Configurações</h3>
        <button class="speeder-close-btn" id="speeder-close-settings">✕</button>
      </div>
      <div class="speeder-modal-body">
        
        <div class="speeder-form-box">
          <strong style="font-size: 13px;">Posição da barra na tela (ou arraste pelo topo)</strong>
          <div class="speeder-pos-grid">
            <button class="speeder-pos-btn" data-pos="top-left">↖ Superior Esquerdo</button>
            <button class="speeder-pos-btn" data-pos="top-center">⬆ Superior Centralizado</button>
            <button class="speeder-pos-btn" data-pos="top-right">↗ Superior Direito</button>
            <button class="speeder-pos-btn" data-pos="bottom-left">↙ Inferior Esquerdo</button>
            <button class="speeder-pos-btn" data-pos="bottom-center">⬇ Inferior Centralizado</button>
            <button class="speeder-pos-btn" data-pos="bottom-right">↘ Inferior Direito</button>
          </div>
        </div>

        <div class="speeder-form-box">
          <strong id="speeder-form-title" style="font-size: 13px;">Adicionar novo atalho</strong>
          <div class="speeder-form-row">
            <input type="text" id="speeder-inp-key" class="speeder-input speeder-input-key" maxlength="1" placeholder="Tecla">
            <select id="speeder-inp-action" class="speeder-select">
              <option value="set">Alternar velocidade fixa (ex: 8.0x)</option>
              <option value="inc">Aumentar velocidade (+x)</option>
              <option value="dec">Diminuir velocidade (-x)</option>
              <option value="toggle">Mostrar / Ocultar barra</option>
            </select>
            <input type="number" id="speeder-inp-val" class="speeder-input speeder-input-val" step="0.05" min="0.05" max="16" value="2.5">
          </div>
          <button id="speeder-save-key-btn" class="speeder-primary-btn">Salvar Atalho</button>
        </div>

        <strong style="font-size: 13px; color: #cccccc;">Atalhos ativos:</strong>
        <div class="speeder-key-list" id="speeder-key-list"></div>
      </div>
      <div class="speeder-modal-footer">
        <button id="speeder-reset-defaults" class="speeder-small-btn">Restaurar Padrões</button>
        <button id="speeder-done-settings" class="speeder-primary-btn">Concluir</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  overlay.querySelectorAll(".speeder-pos-btn").forEach((btn) => {
    btn.onclick = () => {
      const chosenPos = btn.getAttribute("data-pos");
      config.position = {
        mode: "preset",
        preset: chosenPos,
        left: null,
        top: null
      };
      saveConfig();
      applyPanelTransformAndPosition();
      updatePresetButtonsUI();
    };
  });

  document.getElementById("speeder-close-settings").onclick = closeSettingsModal;
  document.getElementById("speeder-done-settings").onclick = closeSettingsModal;
  overlay.onclick = (e) => {
    if (e.target === overlay) closeSettingsModal();
  };

  const actionSelect = document.getElementById("speeder-inp-action");
  const valInput = document.getElementById("speeder-inp-val");
  actionSelect.onchange = () => {
    valInput.style.display = actionSelect.value === "toggle" ? "none" : "block";
  };

  document.getElementById("speeder-save-key-btn").onclick = () => {
    const rawKey = document.getElementById("speeder-inp-key").value.trim().toLowerCase();
    const action = actionSelect.value;
    const val = parseFloat(valInput.value);

    if (!rawKey) {
      alert("Digite uma tecla para o atalho.");
      return;
    }
    if (action !== "toggle" && (isNaN(val) || val <= 0 || val > 16)) {
      alert("Digite um valor válido entre 0.05 e 16.");
      return;
    }

    const newShortcut = { key: rawKey, action, value: action === "toggle" ? 0 : val };

    if (editingIndex !== null) {
      config.shortcuts[editingIndex] = newShortcut;
    } else {
      const existingIdx = config.shortcuts.findIndex((s) => s.key === rawKey);
      if (existingIdx !== -1) {
        config.shortcuts[existingIdx] = newShortcut;
      } else {
        config.shortcuts.push(newShortcut);
      }
    }

    saveConfig();
    resetShortcutForm();
    renderShortcutsList();
  };

  document.getElementById("speeder-reset-defaults").onclick = () => {
    if (confirm("Deseja restaurar atalhos, botões, posição e tamanho para o padrão original?")) {
      config = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
      activeToggleKey = null;
      saveConfig();
      renderPresets();
      applyPanelTransformAndPosition();
      updatePresetButtonsUI();
      resetShortcutForm();
      renderShortcutsList();
    }
  };
}

/* ---------------- ESCUTA DE TECLAS (COM ALTERNÂNCIA/TOGGLE) ---------------- */

document.addEventListener("keydown", (e) => {
  const tag = e.target.tagName.toLowerCase();
  if (tag === "input" || tag === "textarea" || e.target.isContentEditable) return;

  const overlay = document.getElementById("speeder-settings-overlay");
  if (overlay && overlay.style.display === "flex") return;

  const key = e.key.toLowerCase();
  const shortcut = config.shortcuts.find((s) => s.key === key);
  if (!shortcut) return;

  const video = getVideo();
  if (!video && shortcut.action !== "toggle") return;

  e.preventDefault();

  if (shortcut.action === "set") {
    const targetSpeed = Number(shortcut.value);

    // Se apertar a mesma tecla que já está ativada e o vídeo ainda está nessa velocidade, restaura a anterior
    if (activeToggleKey === key && Math.abs(video.playbackRate - targetSpeed) < 0.01) {
      setSpeed(previousSpeedBeforeToggle, true);
      activeToggleKey = null;
    } else {
      // Se nenhum toggle estava ativo antes, guarda a velocidade atual como retorno
      if (activeToggleKey === null) {
        previousSpeedBeforeToggle = video.playbackRate;
      }
      activeToggleKey = key;
      setSpeed(targetSpeed, true);
    }
  } else if (shortcut.action === "inc") {
    setSpeed(video.playbackRate + shortcut.value);
  } else if (shortcut.action === "dec") {
    setSpeed(video.playbackRate - shortcut.value);
  } else if (shortcut.action === "toggle") {
    const panel = document.getElementById("speeder-panel");
    if (panel) panel.style.display = panel.style.display === "none" ? "block" : "none";
  }
});

/* ---------------- INICIALIZAÇÃO ---------------- */

chrome.storage.local.get(["speederConfigV2"], (res) => {
  if (res.speederConfigV2) {
    config = {
      ...DEFAULT_CONFIG,
      ...res.speederConfigV2,
      position: res.speederConfigV2.position || DEFAULT_CONFIG.position,
      scale: res.speederConfigV2.scale || 1.0
    };
  }
  injectUI();
});
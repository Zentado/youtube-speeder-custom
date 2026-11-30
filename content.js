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
  ]
};

let config = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
let editingIndex = null;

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

function saveConfig() {
  chrome.storage.local.set({ speederConfigV2: config });
}

function getActionDescription(item) {
  if (item.action === "set") return `Pula direto para ${Number(item.value).toFixed(2)}x`;
  if (item.action === "inc") return `Aumenta a velocidade em +${item.value}x`;
  if (item.action === "dec") return `Diminui a velocidade em -${item.value}x`;
  if (item.action === "toggle") return `Mostra ou oculta a barra flutuante`;
  return "";
}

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
  settingsOpt.innerHTML = `<span>⚙️</span> Configurações de atalhos`;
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
    }
  };
  container.appendChild(addBtn);
}

/* ---------------- TELA DE CONFIGURAÇÕES DE ATALHOS ---------------- */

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
  overlay.style.display = "flex";
}

function closeSettingsModal() {
  const overlay = document.getElementById("speeder-settings-overlay");
  if (overlay) overlay.style.display = "none";
}

/* ---------------- INJEÇÃO DA INTERFACE NA PÁGINA ---------------- */

function injectUI() {
  if (document.getElementById("speeder-panel")) return;

  // 1. Barra flutuante
  const panel = document.createElement("div");
  panel.id = "speeder-panel";
  panel.innerHTML = `
    <div class="speeder-header">
      <span id="speeder-current">1.00x</span>
      <button class="speeder-gear-btn" id="speeder-open-settings" title="Configurações de atalhos">⚙️</button>
    </div>
    <div class="speeder-slider-row">
      <span>0.1x</span>
      <input type="range" id="speeder-slider" min="0.1" max="16" step="0.05" value="1">
      <span>16x</span>
    </div>
    <div class="speeder-presets" id="speeder-presets"></div>
  `;
  document.body.appendChild(panel);

  panel.oncontextmenu = (e) => {
    e.preventDefault();
    showContextMenu(e.clientX, e.clientY, null);
  };

  document.getElementById("speeder-open-settings").onclick = openSettingsModal;
  document.getElementById("speeder-slider").addEventListener("input", (e) => setSpeed(e.target.value));

  // 2. Menu de contexto (botão direito)
  const ctxMenu = document.createElement("div");
  ctxMenu.id = "speeder-context-menu";
  document.body.appendChild(ctxMenu);

  // 3. Modal de Configurações
  const overlay = document.createElement("div");
  overlay.id = "speeder-settings-overlay";
  overlay.innerHTML = `
    <div class="speeder-modal">
      <div class="speeder-modal-header">
        <h3>⚙️ Configurações de Atalhos</h3>
        <button class="speeder-close-btn" id="speeder-close-settings">✕</button>
      </div>
      <div class="speeder-modal-body">
        <div class="speeder-form-box">
          <strong id="speeder-form-title" style="font-size: 13px;">Adicionar novo atalho</strong>
          <div class="speeder-form-row">
            <input type="text" id="speeder-inp-key" class="speeder-input speeder-input-key" maxlength="1" placeholder="Tecla">
            <select id="speeder-inp-action" class="speeder-select">
              <option value="set">Definir velocidade fixa (ex: 3.0x)</option>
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

  // Eventos do Modal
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
    if (confirm("Deseja restaurar todos os atalhos e botões para o padrão original?")) {
      config = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
      saveConfig();
      renderPresets();
      resetShortcutForm();
      renderShortcutsList();
    }
  };

  renderPresets();
}

/* ---------------- ESCUTA DE TECLAS ---------------- */

document.addEventListener("keydown", (e) => {
  const tag = e.target.tagName.toLowerCase();
  if (tag === "input" || tag === "textarea" || e.target.isContentEditable) return;

  // Não dispara atalhos enquanto a tela de configurações estiver aberta
  const overlay = document.getElementById("speeder-settings-overlay");
  if (overlay && overlay.style.display === "flex") return;

  const key = e.key.toLowerCase();
  const shortcut = config.shortcuts.find((s) => s.key === key);
  if (!shortcut) return;

  const video = getVideo();
  if (!video && shortcut.action !== "toggle") return;

  e.preventDefault();

  if (shortcut.action === "set") {
    setSpeed(shortcut.value);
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
    config = res.speederConfigV2;
  }
  injectUI();
});

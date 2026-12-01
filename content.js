const TRANSLATIONS = {
  en: {
    langName: "🇺🇸 English",
    dragTitle: "Drag to move across the screen",
    settingsTitle: "Settings",
    btnTooltip: "Left-click: apply | Right-click: options",
    addBtnTooltip: "Add custom speed",
    promptNewSpeed: "Enter new speed (between 0.1 and 16):",
    resizeTitle: "Drag diagonally to resize",
    ctxRemove: "Remove value",
    ctxSettings: "Settings",
    modalTitle: "⚙️ Settings",
    langLabel: "Interface language",
    posLabel: "Bar position on screen (or drag by the top)",
    posTopLeft: "↖ Top Left",
    posTopCenter: "⬆ Top Center",
    posTopRight: "↗ Top Right",
    posBottomLeft: "↙ Bottom Left",
    posBottomCenter: "⬇ Bottom Center",
    posBottomRight: "↘ Bottom Right",
    addShortcutTitle: "Add new shortcut",
    editShortcutTitle: "Editing key",
    keyPlaceholder: "Key",
    actionSet: "Toggle fixed speed (e.g. 8.0x)",
    actionInc: "Increase speed (+x)",
    actionDec: "Decrease speed (-x)",
    actionToggle: "Show / Hide bar",
    saveShortcutBtn: "Save Shortcut",
    updateShortcutBtn: "Update Shortcut",
    activeShortcutsLabel: "Active shortcuts:",
    editBtn: "Edit",
    removeBtn: "Remove",
    resetDefaultsBtn: "Restore Defaults",
    doneBtn: "Done",
    descSet: "Toggles {val}x (2nd press restores previous)",
    descInc: "Increases speed by +{val}x",
    descDec: "Decreases speed by -{val}x",
    descToggle: "Shows or hides the floating bar",
    alertEmptyKey: "Please enter a key for the shortcut.",
    alertInvalidVal: "Please enter a valid value between 0.05 and 16.",
    confirmReset: "Restore shortcuts, buttons, position, and size to defaults?"
  },
  pt: {
    langName: "🇧🇷 Português",
    dragTitle: "Arraste para mover pela tela",
    settingsTitle: "Configurações",
    btnTooltip: "Clique esquerdo: aplicar | Clique direito: opções",
    addBtnTooltip: "Adicionar velocidade personalizada",
    promptNewSpeed: "Digite a nova velocidade (entre 0.1 e 16):",
    resizeTitle: "Arraste na diagonal para redimensionar",
    ctxRemove: "Remover valor",
    ctxSettings: "Configurações",
    modalTitle: "⚙️ Configurações",
    langLabel: "Idioma da interface",
    posLabel: "Posição da barra na tela (ou arraste pelo topo)",
    posTopLeft: "↖ Superior Esquerdo",
    posTopCenter: "⬆ Superior Centralizado",
    posTopRight: "↗ Superior Direito",
    posBottomLeft: "↙ Inferior Esquerdo",
    posBottomCenter: "⬇ Inferior Centralizado",
    posBottomRight: "↘ Inferior Direito",
    addShortcutTitle: "Adicionar novo atalho",
    editShortcutTitle: "Editando tecla",
    keyPlaceholder: "Tecla",
    actionSet: "Alternar velocidade fixa (ex: 8.0x)",
    actionInc: "Aumentar velocidade (+x)",
    actionDec: "Diminuir velocidade (-x)",
    actionToggle: "Mostrar / Ocultar barra",
    saveShortcutBtn: "Salvar Atalho",
    updateShortcutBtn: "Atualizar Atalho",
    activeShortcutsLabel: "Atalhos ativos:",
    editBtn: "Editar",
    removeBtn: "Remover",
    resetDefaultsBtn: "Restaurar Padrões",
    doneBtn: "Concluir",
    descSet: "Alterna para {val}x (2º toque volta ao anterior)",
    descInc: "Aumenta a velocidade em +{val}x",
    descDec: "Diminui a velocidade em -{val}x",
    descToggle: "Mostra ou oculta a barra flutuante",
    alertEmptyKey: "Digite uma tecla para o atalho.",
    alertInvalidVal: "Digite um valor válido entre 0.05 e 16.",
    confirmReset: "Deseja restaurar atalhos, botões, posição e tamanho para o padrão original?"
  },
  zh: {
    langName: "🇨🇳 中文 (简体)",
    dragTitle: "拖动以在屏幕上移动",
    settingsTitle: "设置",
    btnTooltip: "左键点击：应用 | 右键点击：选项",
    addBtnTooltip: "添加自定义速度",
    promptNewSpeed: "输入新速度（0.1 到 16 之间）：",
    resizeTitle: "对角拖动以调整大小",
    ctxRemove: "删除数值",
    ctxSettings: "设置",
    modalTitle: "⚙️ 设置",
    langLabel: "界面语言",
    posLabel: "屏幕位置（或拖动顶部移动）",
    posTopLeft: "↖ 左上角",
    posTopCenter: "⬆ 顶部居中",
    posTopRight: "↗ 右上角",
    posBottomLeft: "↙ 左下角",
    posBottomCenter: "⬇ 底部居中",
    posBottomRight: "↘ 右下角",
    addShortcutTitle: "添加新快捷键",
    editShortcutTitle: "正在编辑按键",
    keyPlaceholder: "按键",
    actionSet: "切换固定速度（例如 8.0x）",
    actionInc: "增加速度 (+x)",
    actionDec: "减少速度 (-x)",
    actionToggle: "显示 / 隐藏控制栏",
    saveShortcutBtn: "保存快捷键",
    updateShortcutBtn: "更新快捷键",
    activeShortcutsLabel: "当前快捷键：",
    editBtn: "编辑",
    removeBtn: "删除",
    resetDefaultsBtn: "恢复默认设置",
    doneBtn: "完成",
    descSet: "切换至 {val}x（再次按下恢复原速）",
    descInc: "速度增加 +{val}x",
    descDec: "速度减少 -{val}x",
    descToggle: "显示或隐藏悬浮栏",
    alertEmptyKey: "请输入快捷键按键。",
    alertInvalidVal: "请输入 0.05 到 16 之间的有效数值。",
    confirmReset: "确定要将快捷键、按钮、位置和大小恢复为默认值吗？"
  },
  hi: {
    langName: "🇮🇳 हिन्दी",
    dragTitle: "स्क्रीन पर ले जाने के लिए ड्रैग करें",
    settingsTitle: "सेटिंग्स",
    btnTooltip: "बायाँ क्लिक: लागू करें | दायाँ क्लिक: विकल्प",
    addBtnTooltip: "कस्टम गति जोड़ें",
    promptNewSpeed: "नई गति दर्ज करें (0.1 और 16 के बीच):",
    resizeTitle: "आकार बदलने के लिए तिरछा ड्रैग करें",
    ctxRemove: "मान हटाएँ",
    ctxSettings: "सेटिंग्स",
    modalTitle: "⚙️ सेटिंग्स",
    langLabel: "इंटरफ़ेस भाषा",
    posLabel: "स्क्रीन पर बार की स्थिति (या ऊपर से ड्रैग करें)",
    posTopLeft: "↖ ऊपर बाएँ",
    posTopCenter: "⬆ ऊपर बीच में",
    posTopRight: "↗ ऊपर दाएँ",
    posBottomLeft: "↙ नीचे बाएँ",
    posBottomCenter: "⬇ नीचे बीच में",
    posBottomRight: "↘ नीचे दाएँ",
    addShortcutTitle: "नया शॉर्टकट जोड़ें",
    editShortcutTitle: "कुंजी संपादित हो रही है",
    keyPlaceholder: "कुंजी",
    actionSet: "निश्चित गति टॉगल करें (जैसे 8.0x)",
    actionInc: "गति बढ़ाएँ (+x)",
    actionDec: "गति घटाएँ (-x)",
    actionToggle: "बार दिखाएँ / छिपाएँ",
    saveShortcutBtn: "शॉर्टकट सहेजें",
    updateShortcutBtn: "शॉर्टकट अपडेट करें",
    activeShortcutsLabel: "सक्रिय शॉर्टकट:",
    editBtn: "संपादित करें",
    removeBtn: "हटाएँ",
    resetDefaultsBtn: "डिफ़ॉल्ट रीसेट करें",
    doneBtn: "पूर्ण",
    descSet: "{val}x पर टॉगल करें (दूसरी बार दबाने पर पिछली गति)",
    descInc: "गति +{val}x बढ़ाएँ",
    descDec: "गति -{val}x घटाएँ",
    descToggle: "फ्लोटिंग बार दिखाएँ या छिपाएँ",
    alertEmptyKey: "कृपया शॉर्टकट के लिए एक कुंजी दर्ज करें।",
    alertInvalidVal: "कृपया 0.05 और 16 के बीच एक मान्य मान दर्ज करें।",
    confirmReset: "क्या आप शॉर्टकट, बटन, स्थिति और आकार को डिफ़ॉल्ट पर रीसेट करना चाहते हैं?"
  },
  es: {
    langName: "🇪🇸 Español",
    dragTitle: "Arrastra para mover por la pantalla",
    settingsTitle: "Configuración",
    btnTooltip: "Clic izquierdo: aplicar | Clic derecho: opciones",
    addBtnTooltip: "Añadir velocidad personalizada",
    promptNewSpeed: "Introduce la nueva velocidad (entre 0.1 y 16):",
    resizeTitle: "Arrastra en diagonal para redimensionar",
    ctxRemove: "Eliminar valor",
    ctxSettings: "Configuración",
    modalTitle: "⚙️ Configuración",
    langLabel: "Idioma de la interfaz",
    posLabel: "Posición de la barra (o arrastra desde arriba)",
    posTopLeft: "↖ Superior Izquierda",
    posTopCenter: "⬆ Superior Centrada",
    posTopRight: "↗ Superior Derecha",
    posBottomLeft: "↙ Inferior Izquierda",
    posBottomCenter: "⬇ Inferior Centrada",
    posBottomRight: "↘ Inferior Derecha",
    addShortcutTitle: "Añadir nuevo atajo",
    editShortcutTitle: "Editando tecla",
    keyPlaceholder: "Tecla",
    actionSet: "Alternar velocidad fija (ej. 8.0x)",
    actionInc: "Aumentar velocidad (+x)",
    actionDec: "Disminuir velocidad (-x)",
    actionToggle: "Mostrar / Ocultar barra",
    saveShortcutBtn: "Guardar Atajo",
    updateShortcutBtn: "Actualizar Atajo",
    activeShortcutsLabel: "Atajos activos:",
    editBtn: "Editar",
    removeBtn: "Eliminar",
    resetDefaultsBtn: "Restaurar Valores",
    doneBtn: "Listo",
    descSet: "Alterna a {val}x (2º toque vuelve a la anterior)",
    descInc: "Aumenta la velocidad en +{val}x",
    descDec: "Disminuye la velocidad en -{val}x",
    descToggle: "Muestra u oculta la barra flotante",
    alertEmptyKey: "Introduce una tecla para el atajo.",
    alertInvalidVal: "Introduce un valor válido entre 0.05 y 16.",
    confirmReset: "¿Restaurar atajos, botones, posición y tamaño predeterminados?"
  },
  fr: {
    langName: "🇫🇷 Français",
    dragTitle: "Faites glisser pour déplacer",
    settingsTitle: "Paramètres",
    btnTooltip: "Clic gauche : appliquer | Clic droit : options",
    addBtnTooltip: "Ajouter une vitesse personnalisée",
    promptNewSpeed: "Entrez la nouvelle vitesse (entre 0.1 et 16) :",
    resizeTitle: "Faites glisser en diagonale pour redimensionner",
    ctxRemove: "Supprimer la valeur",
    ctxSettings: "Paramètres",
    modalTitle: "⚙️ Paramètres",
    langLabel: "Langue de l'interface",
    posLabel: "Position de la barre (ou glissez par le haut)",
    posTopLeft: "↖ Haut Gauche",
    posTopCenter: "⬆ Haut Centre",
    posTopRight: "↗ Haut Droite",
    posBottomLeft: "↙ Bas Gauche",
    posBottomCenter: "⬇ Bas Centre",
    posBottomRight: "↘ Bas Droite",
    addShortcutTitle: "Ajouter un raccourci",
    editShortcutTitle: "Modification de la touche",
    keyPlaceholder: "Touche",
    actionSet: "Basculer vitesse fixe (ex. 8.0x)",
    actionInc: "Augmenter la vitesse (+x)",
    actionDec: "Diminuer la vitesse (-x)",
    actionToggle: "Afficher / Masquer la barre",
    saveShortcutBtn: "Enregistrer",
    updateShortcutBtn: "Mettre à jour",
    activeShortcutsLabel: "Raccourcis actifs :",
    editBtn: "Modifier",
    removeBtn: "Supprimer",
    resetDefaultsBtn: "Réinitialiser",
    doneBtn: "Terminer",
    descSet: "Bascule vers {val}x (2e appui : vitesse précédente)",
    descInc: "Augmente la vitesse de +{val}x",
    descDec: "Diminue la vitesse de -{val}x",
    descToggle: "Affiche ou masque la barre flottante",
    alertEmptyKey: "Veuillez saisir une touche pour le raccourci.",
    alertInvalidVal: "Veuillez saisir une valeur valide entre 0.05 et 16.",
    confirmReset: "Restaurer les raccourcis, boutons, position et taille par défaut ?"
  },
  ar: {
    langName: "🇸🇦 العربية",
    dragTitle: "اسحب للتحريك على الشاشة",
    settingsTitle: "الإعدادات",
    btnTooltip: "نقر يسار: تطبيق | نقر يمين: خيارات",
    addBtnTooltip: "إضافة سرعة مخصصة",
    promptNewSpeed: "أدخل السرعة الجديدة (بين 0.1 و 16):",
    resizeTitle: "اسحب قطرياً لتغيير الحجم",
    ctxRemove: "حذف القيمة",
    ctxSettings: "الإعدادات",
    modalTitle: "⚙️ الإعدادات",
    langLabel: "لغة الواجهة",
    posLabel: "موقع الشريط على الشاشة (أو اسحبه من الأعلى)",
    posTopLeft: "↖ أعلى اليسار",
    posTopCenter: "⬆ أعلى الوسط",
    posTopRight: "↗ أعلى اليمين",
    posBottomLeft: "↙ أسفل اليسار",
    posBottomCenter: "⬇ أسفل الوسط",
    posBottomRight: "↘ أسفل اليمين",
    addShortcutTitle: "إضافة اختصار جديد",
    editShortcutTitle: "تعديل المفتاح",
    keyPlaceholder: "مفتاح",
    actionSet: "تبديل سرعة ثابتة (مثل 8.0x)",
    actionInc: "زيادة السرعة (+x)",
    actionDec: "تقليل السرعة (-x)",
    actionToggle: "إظهار / إخفاء الشريط",
    saveShortcutBtn: "حفظ الاختصار",
    updateShortcutBtn: "تحديث الاختصار",
    activeShortcutsLabel: "الاختصارات النشطة:",
    editBtn: "تعديل",
    removeBtn: "حذف",
    resetDefaultsBtn: "استعادة الافتراضي",
    doneBtn: "تم",
    descSet: "تبديل إلى {val}x (الضغطة الثانية تعيد السرعة السابقة)",
    descInc: "زيادة السرعة بمقدار +{val}x",
    descDec: "تقليل السرعة بمقدار -{val}x",
    descToggle: "إظهار أو إخفاء الشريط العائم",
    alertEmptyKey: "يرجى إدخال مفتاح للاختصار.",
    alertInvalidVal: "يرجى إدخال قيمة صالحة بين 0.05 و 16.",
    confirmReset: "هل تريد استعادة الاختصارات والأزرار والموقع والحجم الافتراضي؟"
  },
  bn: {
    langName: "🇧🇩 বাংলা",
    dragTitle: "স্ক্রিনে সরাতে ড্র্যাগ করুন",
    settingsTitle: "সেটিংস",
    btnTooltip: "বাম ক্লিক: প্রয়োগ | ডান ক্লিক: বিকল্প",
    addBtnTooltip: "কাস্টম গতি যোগ করুন",
    promptNewSpeed: "নতুন গতি লিখুন (0.1 থেকে 16 এর মধ্যে):",
    resizeTitle: "আকার পরিবর্তন করতে কোণাকুণি টানুন",
    ctxRemove: "মান মুছুন",
    ctxSettings: "সেটিংস",
    modalTitle: "⚙️ সেটিংস",
    langLabel: "ইন্টারফেস ভাষা",
    posLabel: "স্ক্রিনে বারের অবস্থান (অথবা উপর থেকে টানুন)",
    posTopLeft: "↖ উপরে বামে",
    posTopCenter: "⬆ উপরে মাঝে",
    posTopRight: "↗ উপরে ডানে",
    posBottomLeft: "↙ নিচে বামে",
    posBottomCenter: "⬇ নিচে মাঝে",
    posBottomRight: "↘ নিচে ডানে",
    addShortcutTitle: "নতুন শর্টকাট যোগ করুন",
    editShortcutTitle: "কী সম্পাদনা করা হচ্ছে",
    keyPlaceholder: "কী",
    actionSet: "নির্দিষ্ট গতি টগল করুন (যেমন 8.0x)",
    actionInc: "গতি বাড়ান (+x)",
    actionDec: "গতি কমান (-x)",
    actionToggle: "বার দেখান / লুকান",
    saveShortcutBtn: "শর্টকাট সংরক্ষণ",
    updateShortcutBtn: "শর্টকাট আপডেট",
    activeShortcutsLabel: "সক্রিয় শর্টকাট:",
    editBtn: "সম্পাদনা",
    removeBtn: "মুছুন",
    resetDefaultsBtn: "ডিফল্ট পুনরুদ্ধার",
    doneBtn: "সম্পন্ন",
    descSet: "{val}x-এ টগল করে (২য় চাপে আগের গতিতে ফিরে যায়)",
    descInc: "গতি +{val}x বাড়ায়",
    descDec: "গতি -{val}x কমায়",
    descToggle: "ফ্লোটিং বার দেখায় বা লুকায়",
    alertEmptyKey: "অনুগ্রহ করে শর্টকাটের জন্য একটি কী লিখুন।",
    alertInvalidVal: "অনুগ্রহ করে 0.05 থেকে 16 এর মধ্যে একটি সঠিক মান লিখুন।",
    confirmReset: "আপনি কি শর্টকাট, বাটন, অবস্থান এবং আকার ডিফল্টে ফিরিয়ে আনতে চান?"
  },
  ru: {
    langName: "🇷🇺 Русский",
    dragTitle: "Перетащите для перемещения",
    settingsTitle: "Настройки",
    btnTooltip: "ЛКМ: применить | ПКМ: опции",
    addBtnTooltip: "Добавить свою скорость",
    promptNewSpeed: "Введите новую скорость (от 0.1 до 16):",
    resizeTitle: "Потяните по диагонали для изменения размера",
    ctxRemove: "Удалить значение",
    ctxSettings: "Настройки",
    modalTitle: "⚙️ Настройки",
    langLabel: "Язык интерфейса",
    posLabel: "Позиция панели (или перетащите за верх)",
    posTopLeft: "↖ Сверху слева",
    posTopCenter: "⬆ Сверху по центру",
    posTopRight: "↗ Сверху справа",
    posBottomLeft: "↙ Снизу слева",
    posBottomCenter: "⬇ Снизу по центру",
    posBottomRight: "↘ Снизу справа",
    addShortcutTitle: "Добавить горячую клавишу",
    editShortcutTitle: "Редактирование клавиши",
    keyPlaceholder: "Клавиша",
    actionSet: "Переключить скорость (напр. 8.0x)",
    actionInc: "Увеличить скорость (+x)",
    actionDec: "Уменьшить скорость (-x)",
    actionToggle: "Показать / Скрыть панель",
    saveShortcutBtn: "Сохранить",
    updateShortcutBtn: "Обновить",
    activeShortcutsLabel: "Активные клавиши:",
    editBtn: "Изменить",
    removeBtn: "Удалить",
    resetDefaultsBtn: "Сбросить настройки",
    doneBtn: "Готово",
    descSet: "Переключает на {val}x (2-е нажатие возвращает прежнюю)",
    descInc: "Увеличивает скорость на +{val}x",
    descDec: "Уменьшает скорость на -{val}x",
    descToggle: "Показывает или скрывает панель",
    alertEmptyKey: "Введите клавишу для быстрого доступа.",
    alertInvalidVal: "Введите корректное значение от 0.05 до 16.",
    confirmReset: "Восстановить клавиши, кнопки, позицию и размер по умолчанию?"
  },
  id: {
    langName: "🇮🇩 Bahasa Indonesia",
    dragTitle: "Seret untuk memindahkan",
    settingsTitle: "Pengaturan",
    btnTooltip: "Klik kiri: terapkan | Klik kanan: opsi",
    addBtnTooltip: "Tambah kecepatan kustom",
    promptNewSpeed: "Masukkan kecepatan baru (antara 0.1 dan 16):",
    resizeTitle: "Seret secara diagonal untuk mengubah ukuran",
    ctxRemove: "Hapus nilai",
    ctxSettings: "Pengaturan",
    modalTitle: "⚙️ Pengaturan",
    langLabel: "Bahasa antarmuka",
    posLabel: "Posisi bilah di layar (atau seret bagian atas)",
    posTopLeft: "↖ Kiri Atas",
    posTopCenter: "⬆ Tengah Atas",
    posTopRight: "↗ Kanan Atas",
    posBottomLeft: "↙ Kiri Bawah",
    posBottomCenter: "⬇ Tengah Bawah",
    posBottomRight: "↘ Kanan Bawah",
    addShortcutTitle: "Tambah pintasan baru",
    editShortcutTitle: "Mengedit tombol",
    keyPlaceholder: "Tombol",
    actionSet: "Alihkan kecepatan tetap (mis. 8.0x)",
    actionInc: "Tambah kecepatan (+x)",
    actionDec: "Kurangi kecepatan (-x)",
    actionToggle: "Tampilkan / Sembunyikan bilah",
    saveShortcutBtn: "Simpan Pintasan",
    updateShortcutBtn: "Perbarui Pintasan",
    activeShortcutsLabel: "Pintasan aktif:",
    editBtn: "Edit",
    removeBtn: "Hapus",
    resetDefaultsBtn: "Pulihkan Default",
    doneBtn: "Selesai",
    descSet: "Beralih ke {val}x (tekan ke-2 kembali ke sebelumnya)",
    descInc: "Menambah kecepatan sebesar +{val}x",
    descDec: "Mengurangi kecepatan sebesar -{val}x",
    descToggle: "Menampilkan atau menyembunyikan bilah",
    alertEmptyKey: "Masukkan tombol untuk pintasan.",
    alertInvalidVal: "Masukkan nilai valid antara 0.05 dan 16.",
    confirmReset: "Pulihkan pintasan, tombol, posisi, dan ukuran ke default?"
  },
  ur: {
    langName: "🇵🇰 اردو",
    dragTitle: "اسکرین پر منتقل کرنے کے لیے گھسیٹیں",
    settingsTitle: "ترتیبات",
    btnTooltip: "بایاں کلک: لاگو کریں | دایاں کلک: اختیارات",
    addBtnTooltip: "حسبِ منشا رفتار شامل کریں",
    promptNewSpeed: "نئی رفتار درج کریں (0.1 اور 16 کے درمیان):",
    resizeTitle: "سائز تبدیل کرنے کے لیے ترچھا گھسیٹیں",
    ctxRemove: "قدر ہٹائیں",
    ctxSettings: "ترتیبات",
    modalTitle: "⚙️ ترتیبات",
    langLabel: "انٹرفیس کی زبان",
    posLabel: "اسکرین پر بار کی پوزیشن (یا اوپر سے گھسیٹیں)",
    posTopLeft: "↖ اوپر بائیں",
    posTopCenter: "⬆ اوپر درمیان",
    posTopRight: "↗ اوپر دائیں",
    posBottomLeft: "↙ نیچے بائیں",
    posBottomCenter: "⬇ نیچے درمیان",
    posBottomRight: "↘ نیچے دائیں",
    addShortcutTitle: "نیا شارٹ کٹ شامل کریں",
    editShortcutTitle: "بٹن میں ترمیم",
    keyPlaceholder: "بٹن",
    actionSet: "مقررہ رفتار تبدیل کریں (مثلاً 8.0x)",
    actionInc: "رفتار بڑھائیں (+x)",
    actionDec: "رفتار کم کریں (-x)",
    actionToggle: "بار دکھائیں / چھپائیں",
    saveShortcutBtn: "شارٹ کٹ محفوظ کریں",
    updateShortcutBtn: "شارٹ کٹ اپ ڈیٹ کریں",
    activeShortcutsLabel: "فعال شارٹ کٹس:",
    editBtn: "ترمیم",
    removeBtn: "ہٹائیں",
    resetDefaultsBtn: "ڈیفالٹ بحال کریں",
    doneBtn: "مکمل",
    descSet: "{val}x پر منتقل کریں (دوسری بار دبانے پر پچھلی رفتار)",
    descInc: "رفتار میں +{val}x اضافہ کریں",
    descDec: "رفتار میں -{val}x کمی کریں",
    descToggle: "فلوٹنگ بار دکھائیں یا چھپائیں",
    alertEmptyKey: "براہ کرم شارٹ کٹ کے لیے کوئی بٹن درج کریں۔",
    alertInvalidVal: "براہ کرم 0.05 اور 16 کے درمیان درست قدر درج کریں۔",
    confirmReset: "کیا آپ شارٹ کٹس، بٹن، پوزیشن اور سائز کو ڈیفالٹ پر بحال کرنا چاہتے ہیں؟"
  },
  de: {
    langName: "🇩🇪 Deutsch",
    dragTitle: "Ziehen zum Verschieben",
    settingsTitle: "Einstellungen",
    btnTooltip: "Linksklick: anwenden | Rechtsklick: Optionen",
    addBtnTooltip: "Eigene Geschwindigkeit hinzufügen",
    promptNewSpeed: "Neue Geschwindigkeit eingeben (zwischen 0.1 und 16):",
    resizeTitle: "Diagonal ziehen zum Skalieren",
    ctxRemove: "Wert entfernen",
    ctxSettings: "Einstellungen",
    modalTitle: "⚙️ Einstellungen",
    langLabel: "Sprache der Oberfläche",
    posLabel: "Position auf dem Bildschirm (oder oben ziehen)",
    posTopLeft: "↖ Oben Links",
    posTopCenter: "⬆ Oben Mitte",
    posTopRight: "↗ Oben Rechts",
    posBottomLeft: "↙ Unten Links",
    posBottomCenter: "⬇ Unten Mitte",
    posBottomRight: "↘ Unten Rechts",
    addShortcutTitle: "Neues Tastenkürzel hinzufügen",
    editShortcutTitle: "Taste bearbeiten",
    keyPlaceholder: "Taste",
    actionSet: "Feste Geschwindigkeit umschalten (z. B. 8.0x)",
    actionInc: "Geschwindigkeit erhöhen (+x)",
    actionDec: "Geschwindigkeit verringern (-x)",
    actionToggle: "Leiste ein- / ausblenden",
    saveShortcutBtn: "Speichern",
    updateShortcutBtn: "Aktualisieren",
    activeShortcutsLabel: "Aktive Tastenkürzel:",
    editBtn: "Bearbeiten",
    removeBtn: "Entfernen",
    resetDefaultsBtn: "Standard wiederherstellen",
    doneBtn: "Fertig",
    descSet: "Schaltet auf {val}x (2. Drücken: vorherige Geschwindigkeit)",
    descInc: "Erhöht Geschwindigkeit um +{val}x",
    descDec: "Verringert Geschwindigkeit um -{val}x",
    descToggle: "Blendet die schwebende Leiste ein oder aus",
    alertEmptyKey: "Bitte gib eine Taste für das Kürzel ein.",
    alertInvalidVal: "Bitte gib einen gültigen Wert zwischen 0.05 und 16 ein.",
    confirmReset: "Tastenkürzel, Buttons, Position und Größe auf Standard zurücksetzen?"
  }
};

function t(key) {
  const lang = config.lang && TRANSLATIONS[config.lang] ? config.lang : "en";
  return TRANSLATIONS[lang][key] || TRANSLATIONS.en[key] || key;
}

const DEFAULT_CONFIG = {
  lang: "en",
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

let activeToggleKey = null;
let previousSpeedBeforeToggle = 1.0;

function getVideo() {
  return document.querySelector("video");
}

function setSpeed(rate, fromToggleShortcut = false) {
  const video = getVideo();
  const clamped = Math.min(16, Math.max(0.1, parseFloat(rate)));
  if (video) video.playbackRate = clamped;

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
  if (item.action === "set") return t("descSet").replace("{val}", Number(item.value).toFixed(2));
  if (item.action === "inc") return t("descInc").replace("{val}", item.value);
  if (item.action === "dec") return t("descDec").replace("{val}", item.value);
  if (item.action === "toggle") return t("descToggle");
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
    removeOpt.innerHTML = `<span>🗑️</span> ${t("ctxRemove")} <b>${presetValue}x</b>`;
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
  settingsOpt.innerHTML = `<span>⚙️</span> ${t("ctxSettings")}`;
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
    btn.title = t("btnTooltip");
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
  addBtn.title = t("addBtnTooltip");
  addBtn.onclick = () => {
    const input = prompt(t("promptNewSpeed"), "3");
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

/* ---------------- TELA DE CONFIGURAÇÕES & ATUALIZAÇÃO DE IDIOMA ---------------- */

function updateUITexts() {
  const dragHandle = document.getElementById("speeder-drag-handle");
  if (dragHandle) dragHandle.title = t("dragTitle");

  const gearBtn = document.getElementById("speeder-open-settings");
  if (gearBtn) gearBtn.title = t("settingsTitle");

  const resizeHandle = document.getElementById("speeder-resize-handle");
  if (resizeHandle) resizeHandle.title = t("resizeTitle");

  const modalTitle = document.getElementById("speeder-modal-title");
  if (modalTitle) modalTitle.textContent = t("modalTitle");

  const langLabel = document.getElementById("speeder-lang-label");
  if (langLabel) langLabel.textContent = t("langLabel");

  const posLabel = document.getElementById("speeder-pos-label");
  if (posLabel) posLabel.textContent = t("posLabel");

  const posMap = {
    "top-left": "posTopLeft",
    "top-center": "posTopCenter",
    "top-right": "posTopRight",
    "bottom-left": "posBottomLeft",
    "bottom-center": "posBottomCenter",
    "bottom-right": "posBottomRight"
  };
  document.querySelectorAll(".speeder-pos-btn").forEach((btn) => {
    const key = posMap[btn.getAttribute("data-pos")];
    if (key) btn.textContent = t(key);
  });

  const keyInput = document.getElementById("speeder-inp-key");
  if (keyInput) keyInput.placeholder = t("keyPlaceholder");

  const actionSelect = document.getElementById("speeder-inp-action");
  if (actionSelect) {
    actionSelect.options[0].text = t("actionSet");
    actionSelect.options[1].text = t("actionInc");
    actionSelect.options[2].text = t("actionDec");
    actionSelect.options[3].text = t("actionToggle");
  }

  const activeLabel = document.getElementById("speeder-active-label");
  if (activeLabel) activeLabel.textContent = t("activeShortcutsLabel");

  const resetBtn = document.getElementById("speeder-reset-defaults");
  if (resetBtn) resetBtn.textContent = t("resetDefaultsBtn");

  const doneBtn = document.getElementById("speeder-done-settings");
  if (doneBtn) doneBtn.textContent = t("doneBtn");

  if (editingIndex !== null && config.shortcuts[editingIndex]) {
    document.getElementById("speeder-form-title").textContent = `${t("editShortcutTitle")} "${config.shortcuts[editingIndex].key.toUpperCase()}"`;
    document.getElementById("speeder-save-key-btn").textContent = t("updateShortcutBtn");
  } else {
    const formTitle = document.getElementById("speeder-form-title");
    if (formTitle) formTitle.textContent = t("addShortcutTitle");
    const saveBtn = document.getElementById("speeder-save-key-btn");
    if (saveBtn) saveBtn.textContent = t("saveShortcutBtn");
  }

  renderPresets();
  renderShortcutsList();
}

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
        <button class="speeder-small-btn" data-edit="${index}">${t("editBtn")}</button>
        <button class="speeder-small-btn speeder-del-btn" data-del="${index}">${t("removeBtn")}</button>
      </div>
    `;
    list.appendChild(row);
  });

  list.querySelectorAll("[data-edit]").forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.getAttribute("data-edit"));
      const item = config.shortcuts[idx];
      editingIndex = idx;

      document.getElementById("speeder-form-title").textContent = `${t("editShortcutTitle")} "${item.key.toUpperCase()}"`;
      document.getElementById("speeder-inp-key").value = item.key.toUpperCase();
      document.getElementById("speeder-inp-action").value = item.action;
      const valInput = document.getElementById("speeder-inp-val");
      valInput.value = item.value;
      valInput.style.display = item.action === "toggle" ? "none" : "block";
      document.getElementById("speeder-save-key-btn").textContent = t("updateShortcutBtn");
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
  document.getElementById("speeder-form-title").textContent = t("addShortcutTitle");
  document.getElementById("speeder-inp-key").value = "";
  document.getElementById("speeder-inp-action").value = "set";
  const valInput = document.getElementById("speeder-inp-val");
  valInput.value = "2.5";
  valInput.style.display = "block";
  document.getElementById("speeder-save-key-btn").textContent = t("saveShortcutBtn");
}

function openSettingsModal() {
  const overlay = document.getElementById("speeder-settings-overlay");
  if (!overlay) return;
  const langSelect = document.getElementById("speeder-inp-lang");
  if (langSelect) langSelect.value = config.lang || "en";
  resetShortcutForm();
  updateUITexts();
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
    <div class="speeder-header" id="speeder-drag-handle">
      <span id="speeder-current">1.00x</span>
      <button class="speeder-gear-btn" id="speeder-open-settings">⚙️</button>
    </div>
    <div class="speeder-slider-row">
      <span>0.1x</span>
      <input type="range" id="speeder-slider" min="0.1" max="16" step="0.05" value="1">
      <span>16x</span>
    </div>
    <div class="speeder-presets" id="speeder-presets"></div>
    <div class="speeder-resize-handle" id="speeder-resize-handle"></div>
  `;
  document.body.appendChild(panel);

  makePanelDraggable(panel, document.getElementById("speeder-drag-handle"));
  makePanelResizable(panel, document.getElementById("speeder-resize-handle"));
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

  const langOptionsHTML = Object.entries(TRANSLATIONS)
    .map(([code, data]) => `<option value="${code}">${data.langName}</option>`)
    .join("");

  const overlay = document.createElement("div");
  overlay.id = "speeder-settings-overlay";
  overlay.innerHTML = `
    <div class="speeder-modal">
      <div class="speeder-modal-header">
        <h3 id="speeder-modal-title"></h3>
        <button class="speeder-close-btn" id="speeder-close-settings">✕</button>
      </div>
      <div class="speeder-modal-body">

        <div class="speeder-form-box">
          <div class="speeder-form-row" style="align-items: center; justify-content: space-between;">
            <strong id="speeder-lang-label" style="font-size: 13px;"></strong>
            <select id="speeder-inp-lang" class="speeder-select" style="max-width: 210px;">
              ${langOptionsHTML}
            </select>
          </div>
        </div>
        
        <div class="speeder-form-box">
          <strong id="speeder-pos-label" style="font-size: 13px;"></strong>
          <div class="speeder-pos-grid">
            <button class="speeder-pos-btn" data-pos="top-left"></button>
            <button class="speeder-pos-btn" data-pos="top-center"></button>
            <button class="speeder-pos-btn" data-pos="top-right"></button>
            <button class="speeder-pos-btn" data-pos="bottom-left"></button>
            <button class="speeder-pos-btn" data-pos="bottom-center"></button>
            <button class="speeder-pos-btn" data-pos="bottom-right"></button>
          </div>
        </div>

        <div class="speeder-form-box">
          <strong id="speeder-form-title" style="font-size: 13px;"></strong>
          <div class="speeder-form-row">
            <input type="text" id="speeder-inp-key" class="speeder-input speeder-input-key" maxlength="1">
            <select id="speeder-inp-action" class="speeder-select">
              <option value="set"></option>
              <option value="inc"></option>
              <option value="dec"></option>
              <option value="toggle"></option>
            </select>
            <input type="number" id="speeder-inp-val" class="speeder-input speeder-input-val" step="0.05" min="0.05" max="16" value="2.5">
          </div>
          <button id="speeder-save-key-btn" class="speeder-primary-btn"></button>
        </div>

        <strong id="speeder-active-label" style="font-size: 13px; color: #cccccc;"></strong>
        <div class="speeder-key-list" id="speeder-key-list"></div>
      </div>
      <div class="speeder-modal-footer">
        <button id="speeder-reset-defaults" class="speeder-small-btn"></button>
        <button id="speeder-done-settings" class="speeder-primary-btn"></button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const langSelect = document.getElementById("speeder-inp-lang");
  langSelect.value = config.lang || "en";
  langSelect.onchange = () => {
    config.lang = langSelect.value;
    saveConfig();
    updateUITexts();
  };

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
      alert(t("alertEmptyKey"));
      return;
    }
    if (action !== "toggle" && (isNaN(val) || val <= 0 || val > 16)) {
      alert(t("alertInvalidVal"));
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
    if (confirm(t("confirmReset"))) {
      const currentLang = config.lang;
      config = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
      config.lang = currentLang;
      activeToggleKey = null;
      saveConfig();
      updateUITexts();
      applyPanelTransformAndPosition();
      updatePresetButtonsUI();
      resetShortcutForm();
    }
  };

  updateUITexts();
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

    if (activeToggleKey === key && Math.abs(video.playbackRate - targetSpeed) < 0.01) {
      setSpeed(previousSpeedBeforeToggle, true);
      activeToggleKey = null;
    } else {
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
      lang: res.speederConfigV2.lang || "en",
      position: res.speederConfigV2.position || DEFAULT_CONFIG.position,
      scale: res.speederConfigV2.scale || 1.0
    };
  }
  injectUI();
});
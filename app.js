/* Café & Concha — interatividade */

// ---------------------------------------------------------------------------
// Dados dos métodos de preparo (ícones SVG em traço fino, sem emojis)
// ---------------------------------------------------------------------------
const METHODS = [
  {
    id: "v60",
    name: "Coado V60",
    ratio: 15,
    grind: "Médio-fino (como açúcar)",
    temp: "92–96 °C",
    time: "2min30s – 3min30s",
    tip: "Despeje a água em movimentos circulares lentos, começando pelo centro. Evite molhar apenas as bordas do filtro de papel.",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 L 6 21 L 18 21 Z"/><path d="M12 10 L 12 21"/><path d="M9 14 L 15 14"/></svg>`,
  },
  {
    id: "french",
    name: "Prensa Francesa",
    ratio: 15,
    grind: "Grosso (como sal de pimenta)",
    temp: "93–96 °C",
    time: "4 minutos",
    tip: "Mexa gentilmente após adicionar a água, espere 4 minutos e desça o êmbolo devagar, sem forçar.",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 6 H 17"/><rect x="7" y="8" width="10" height="12" rx="2"/><path d="M7 20 H 17"/><line x1="12" y1="6" x2="12" y2="20"/></svg>`,
  },
  {
    id: "espresso",
    name: "Espresso",
    ratio: 2,
    grind: "Muito fino (como sal refinado)",
    temp: "90–94 °C",
    time: "25–30 segundos",
    tip: "Use cerca de 18 g de café para aproximadamente 36 ml de extração. Ajuste a moagem se o tempo ficar fora da faixa.",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 7 H 15"/><path d="M9 7 Q 12 3 15 7"/><path d="M9 7 L 11 19 Q 12 21 13 19 L 15 7 Z"/><ellipse cx="12" cy="8" rx="3" ry="1"/></svg>`,
  },
  {
    id: "coldbrew",
    name: "Cold Brew",
    ratio: 8,
    grind: "Muito grosso",
    temp: "Temperatura ambiente ou gelada",
    time: "12–18 horas",
    tip: "Misture café moído e água fria, deixe na geladeira e coe com filtro de papel ou pano fino antes de servir.",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="6" width="8" height="14" rx="2"/><path d="M8 13 H 16"/><path d="M12 6 Q 10 4 12 2 M12 6 Q 14 4 12 2"/><path d="M12 18 Q 10 18 10 20 Q 10 22 12 22 Q 14 22 14 20 Q 14 18 12 18"/></svg>`,
  },
];

// ---------------------------------------------------------------------------
// Dados das receitas rápidas (ícones SVG em traço fino, sem emojis)
// ---------------------------------------------------------------------------
const RECIPES = [
  {
    id: "latte",
    name: "Latte Gelado",
    tag: "Gelado • 3 min",
    desc: "Espresso suave sobre gelo com leite gelado. Refrescante e delicado.",
    ingredients: ["1 dose de espresso (60 ml)", "120 ml de leite gelado", "Cubos de gelo", "Xarope de baunilha a gosto (opcional)"],
    steps: [
      "Encha um copo alto com cubos de gelo.",
      "Prepare o espresso e despeje direto sobre o gelo.",
      "Complete com leite gelado e mexa levemente.",
      "Adicione xarope de baunilha se quiser um toque doce.",
    ],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6 H 16 L 18 18 H 6 Z"/><path d="M8 18 H 16"/><path d="M12 6 L 12 18"/><path d="M10 8 Q 12 6 14 8"/></svg>`,
  },
  {
    id: "cappuccino",
    name: "Cappuccino Cremoso",
    tag: "Quente • 5 min",
    desc: "Partes iguais de espresso, leite vaporizado e espuma densa. Um clássico reconfortante.",
    ingredients: ["1 dose de espresso (60 ml)", "60 ml de leite vaporizado", "60 ml de espuma de leite", "Pitada de cacau em pó ou canela"],
    steps: [
      "Prepare o espresso em uma xícara grande.",
      "Vaporize o leite até formar uma espuma cremosa e densa.",
      "Despeje o leite vaporizado sobre o espresso.",
      "Finalize com a espuma e polvilhe cacau ou canela por cima.",
    ],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6 H 15"/><path d="M9 6 Q 12 3 15 6"/><path d="M9 6 L 11 18 Q 12 20 13 18 L 15 6 Z"/><path d="M11 8 Q 12 7 13 9 M 10 11 Q 12 9 14 11"/></svg>`,
  },
  {
    id: "canela",
    name: "Café com Canela",
    tag: "Quente • 4 min",
    desc: "Café coado aromatizado com canela em pau. Perfeito para tardes frias.",
    ingredients: ["1 xícara de café coado (150 ml)", "1 pau de canela", "Leite ou creme de leite (opcional)", "Açúcar ou mel a gosto (opcional)"],
    steps: [
      "Prepare o coado normalmente.",
      "Ferva o pau de canela com um pouco de água por 2 minutos para soltar o aroma.",
      "Misture a infusão de canela ao café.",
      "Adicione leite, creme ou adoçante se desejar e sirva quentinho.",
    ],
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6 H 16"/><path d="M8 6 Q 12 2 16 6"/><path d="M8 6 L 10 18 Q 12 20 14 18 L 16 6 Z"/><path d="M11 8 L 13 14"/></svg>`,
  },
];

// ---------------------------------------------------------------------------
// Estado da calculadora
// ---------------------------------------------------------------------------
const INTENSITY_MULTIPLIER = {
  suave: 1.2,      // mais água por grama = mais suave
  equilibrado: 1.0,
  intenso: 0.8,    // menos água por grama = mais intenso
};

// ---------------------------------------------------------------------------
// Guia de métodos de preparo
// ---------------------------------------------------------------------------
const methodGrid = document.getElementById("methodGrid");
const detailPanel = document.getElementById("methodDetail");
const detailContent = document.getElementById("detailContent");
const closeDetail = document.getElementById("closeDetail");

let activeMethodId = null;

function renderMethods() {
  METHODS.forEach((method, index) => {
    const card = document.createElement("article");
    card.className = "method-card fade-in";
    card.style.animationDelay = `${index * 0.08}s`;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Ver detalhes do ${method.name}`);
    card.dataset.id = method.id;
    card.innerHTML = `
      <div class="method-icon">${method.svg}</div>
      <h3>${method.name}</h3>
      <p>Proporção 1:${method.ratio}</p>
    `;
    card.addEventListener("click", () => openDetail(method));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDetail(method);
      }
    });
    methodGrid.appendChild(card);
  });
}

function setActiveCard(id) {
  document.querySelectorAll(".method-card").forEach((card) => {
    card.classList.toggle("is-active", card.dataset.id === id);
  });
  activeMethodId = id;
}

function openDetail(method) {
  setActiveCard(method.id);

  detailContent.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
      <div class="method-icon">${method.svg}</div>
      <h3>${method.name}</h3>
    </div>
    <div class="detail-meta">
      <div class="meta-item"><strong>1:${method.ratio}</strong><span>proporção</span></div>
      <div class="meta-item"><strong>${method.grind}</strong><span>moagem</span></div>
      <div class="meta-item"><strong>${method.temp}</strong><span>temperatura</span></div>
      <div class="meta-item"><strong>${method.time}</strong><span>tempo</span></div>
    </div>
    <p>${method.tip}</p>
    <button class="btn-use-calc" id="btnUseCalc" type="button">Usar na calculadora →</button>
  `;

  detailPanel.hidden = false;
  detailPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });

  document.getElementById("btnUseCalc").addEventListener("click", () => {
    useInCalculator(method.id);
  });
}

function closeDetailPanel() {
  detailPanel.hidden = true;
  setActiveCard(null);
}

function useInCalculator(methodId) {
  const select = document.getElementById("calcMethod");
  for (const option of select.options) {
    if (option.dataset.name === METHODS.find((m) => m.id === methodId).name) {
      select.value = option.value;
      break;
    }
  }
  calculate();
  document.getElementById("calculadora").scrollIntoView({ behavior: "smooth", block: "start" });
  closeDetailPanel();
}

closeDetail.addEventListener("click", closeDetailPanel);
detailPanel.addEventListener("click", (e) => {
  if (e.target === detailPanel) closeDetailPanel();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !detailPanel.hidden) closeDetailPanel();
});

// ---------------------------------------------------------------------------
// Calculadora de proporção
// ---------------------------------------------------------------------------
const calcMethod = document.getElementById("calcMethod");
const calcWater = document.getElementById("calcWater");
const calcIntensity = document.getElementById("calcIntensity");
const calcResult = document.getElementById("calcResult");
const calcWaterResult = document.getElementById("calcWaterResult");
const calcRatioResult = document.getElementById("calcRatioResult");
const calcGrindResult = document.getElementById("calcGrindResult");
const quickBtns = document.querySelectorAll(".quick-btn");

function calculate() {
  const method = METHODS.find((m) => m.ratio === Number(calcMethod.value));
  if (!method) return;

  const water = Number(calcWater.value);
  if (!water || water <= 0) {
    calcResult.textContent = "— g";
    calcWaterResult.textContent = "— ml";
    calcRatioResult.textContent = "—";
    calcGrindResult.textContent = "—";
    return;
  }

  const intensity = calcIntensity.value;
  const multiplier = INTENSITY_MULTIPLIER[intensity];
  const effectiveRatio = method.ratio * multiplier;

  const grams = water / effectiveRatio;
  const ratioDisplay = `1:${effectiveRatio.toFixed(2)}`;

  calcResult.textContent = grams.toFixed(1).replace(".", ",") + " g";
  calcWaterResult.textContent = water.toFixed(0).replace(".", ",") + " ml";
  calcRatioResult.textContent = ratioDisplay;
  calcGrindResult.textContent = method.grind;
}

function setWater(ml) {
  calcWater.value = ml;
  // Atualiza estado dos botões rápidos
  quickBtns.forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.ml === String(ml));
  });
  calculate();
}

calcMethod.addEventListener("change", calculate);
calcWater.addEventListener("input", calculate);
calcIntensity.addEventListener("change", calculate);

quickBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    setWater(Number(btn.dataset.ml));
  });
});

// Inicializa com 250 ml já selecionado
setWater(250);

// ---------------------------------------------------------------------------
// Receitas rápidas
// ---------------------------------------------------------------------------
const recipeGrid = document.getElementById("recipeGrid");
const RECIPE_STORAGE_KEY = "cca-recipe-";

function loadRecipeState(recipeId) {
  const raw = localStorage.getItem(RECIPE_STORAGE_KEY + recipeId);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveRecipeState(recipeId, checked) {
  localStorage.setItem(RECIPE_STORAGE_KEY + recipeId, JSON.stringify(checked));
}

function renderRecipes() {
  RECIPES.forEach((recipe) => {
    const card = document.createElement("article");
    card.className = "recipe-card slide-up";
    card.innerHTML = `
      <div class="recipe-header">
        <div class="recipe-icon">${recipe.svg}</div>
        <h3 style="margin:0;">${recipe.name}</h3>
        <span class="recipe-tag">${recipe.tag}</span>
      </div>
      <p>${recipe.desc}</p>
      <div class="ingredients" id="ings-${recipe.id}">
        ${recipe.ingredients
          .map(
            (ing, i) =>
              `<label class="ingredient"><input type="checkbox" data-idx="${i}"><span>${ing}</span></label>`
          )
          .join("")}
      </div>
      <div class="recipe-progress" id="progress-${recipe.id}">0 de ${recipe.ingredients.length} separados</div>
      <div class="recipe-actions">
        <button class="btn-steps" data-id="${recipe.id}" type="button">Ver modo de preparo</button>
      </div>
      <ul class="steps" id="steps-${recipe.id}">
        ${recipe.steps.map((s) => `<li>${s}</li>`).join("")}
      </ul>
      <p class="recipe-note" id="note-${recipe.id}">Todos os ingredientes já separados!</p>
    `;

    const toggle = card.querySelector(".btn-steps");
    const stepsEl = card.querySelector(`#steps-${recipe.id}`);
    const noteEl = card.querySelector(`#note-${recipe.id}`);
    const progressEl = card.querySelector(`#progress-${recipe.id}`);
    const checkboxes = card.querySelectorAll(".ingredient input");
    const recipeId = recipe.id;

    // Restaura estado salvo
    const saved = loadRecipeState(recipeId);
    if (saved) {
      checkboxes.forEach((cb, i) => {
        if (saved[i]) cb.checked = true;
      });
    }
    updateProgress(checkboxes, progressEl, noteEl);

    toggle.addEventListener("click", () => {
      const open = stepsEl.classList.toggle("open");
      toggle.textContent = open ? "Ocultar modo de preparo" : "Ver modo de preparo";
      toggle.classList.toggle("open", open);
    });

    checkboxes.forEach((cb) => {
      cb.addEventListener("change", () => {
        const checked = Array.from(checkboxes).map((c) => c.checked);
        saveRecipeState(recipeId, checked);
        updateProgress(checkboxes, progressEl, noteEl);
      });
    });

    recipeGrid.appendChild(card);
  });
}

function updateProgress(checkboxes, progressEl, noteEl) {
  const total = checkboxes.length;
  const done = Array.from(checkboxes).filter((c) => c.checked).length;
  progressEl.textContent = `${done} de ${total} separados`;
  noteEl.classList.toggle("show", done === total && total > 0);
  checkboxes.forEach((cb, i) => {
    cb.closest(".ingredient").classList.toggle("done", cb.checked);
  });
}

// ---------------------------------------------------------------------------
// Tema claro / escuro
// ---------------------------------------------------------------------------
const themeToggle = document.getElementById("themeToggle");
const toggleIcon = document.getElementById("toggleIcon"); // mantido por compatibilidade, não usado mais
const toggleText = document.getElementById("toggleText"); // mantido por compatibilidade, não usado mais

const THEME_KEY = "cafe-concha-theme";

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.setAttribute("data-theme", "dark");
    themeToggle.setAttribute("aria-pressed", "true");
  } else {
    document.body.removeAttribute("data-theme");
    themeToggle.setAttribute("aria-pressed", "false");
  }
  localStorage.setItem(THEME_KEY, theme);
}

function getInitialTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

themeToggle.addEventListener("click", () => {
  const current = document.body.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// ---------------------------------------------------------------------------
// Inicialização
// ---------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(getInitialTheme());
  renderMethods();
  renderRecipes();
  calculate();
});

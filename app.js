/* Cinnamon Café — interatividade */

// ---------------------------------------------------------------------------
// Ícones da biblioteca Lucide (nomes válidos, sem SVGs desenhados à mão)
// ---------------------------------------------------------------------------
const METHODS = [
  {
    id: "v60",
    name: "Coado V60",
    icon: "droplets",
    ratio: 15,
    grind: "Média",
    temp: "92–96 °C",
    time: "2min30s – 3min30s",
    tip: "Despeje a água em movimentos circulares lentos, começando pelo centro. Evite molhar apenas as bordas do filtro de papel.",
  },
  {
    id: "french",
    name: "Prensa Francesa",
    icon: "flask-conical",
    ratio: 15,
    grind: "Grossa",
    temp: "93–96 °C",
    time: "4 minutos",
    tip: "Mexa gentilmente após adicionar a água, espere 4 minutos e desça o êmbolo devagar, sem forçar.",
  },
  {
    id: "espresso",
    name: "Espresso",
    icon: "coffee",
    ratio: 2,
    grind: "Fina",
    temp: "90–94 °C",
    time: "25–30 segundos",
    tip: "Use cerca de 18 g de café para aproximadamente 36 ml de extração. Ajuste a moagem se o tempo ficar fora da faixa.",
  },
  {
    id: "coldbrew",
    name: "Cold Brew",
    icon: "snowflake",
    ratio: 8,
    grind: "Grossa",
    temp: "Fria ou ambiente",
    time: "12–18 horas",
    tip: "Misture café moído e água fria, deixe na geladeira e coe com filtro de papel ou pano fino antes de servir.",
  },
];

const RECIPES = [
  {
    id: "latte",
    name: "Latte Gelado",
    icon: "milk",
    tag: "Gelado • 3 min",
    desc: "Espresso suave sobre gelo com leite gelado. Refrescante e delicado.",
    ingredients: ["1 dose de espresso (60 ml)", "120 ml de leite gelado", "Cubos de gelo", "Xarope de baunilha a gosto (opcional)"],
    steps: [
      "Encha um copo alto com cubos de gelo.",
      "Prepare o espresso e despeje direto sobre o gelo.",
      "Complete com leite gelado e mexa levemente.",
      "Adicione xarope de baunilha se quiser um toque doce.",
    ],
  },
  {
    id: "cappuccino",
    name: "Cappuccino Cremoso",
    icon: "coffee",
    tag: "Quente • 5 min",
    desc: "Partes iguais de espresso, leite vaporizado e espuma densa. Um clássico reconfortante.",
    ingredients: ["1 dose de espresso (60 ml)", "60 ml de leite vaporizado", "60 ml de espuma de leite", "Pitada de cacau em pó ou canela"],
    steps: [
      "Prepare o espresso em uma xícara grande.",
      "Vaporize o leite até formar uma espuma cremosa e densa.",
      "Despeje o leite vaporizado sobre o espresso.",
      "Finalize com a espuma e polvilhe cacau ou canela por cima.",
    ],
  },
  {
    id: "canela",
    name: "Café com Canela",
    icon: "leaf",
    tag: "Quente • 4 min",
    desc: "Café coado aromatizado com canela em pau. Perfeito para tardes frias.",
    ingredients: ["1 xícara de café coado (150 ml)", "1 pau de canela", "Leite ou creme de leite (opcional)", "Açúcar ou mel a gosto (opcional)"],
    steps: [
      "Prepare o coado normalmente.",
      "Ferva o pau de canela com um pouco de água por 2 minutos para soltar o aroma.",
      "Misture a infusão de canela ao café.",
      "Adicione leite, creme ou adoçante se desejar e sirva quentinho.",
    ],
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
      <div class="icon-badge">
        <svg data-lucide="${method.icon}" aria-hidden="true"></svg>
      </div>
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
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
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
    <div class="detail-header">
      <div class="detail-title-group" style="display:flex;align-items:center;gap:12px;">
        <div class="icon-badge">
          <svg data-lucide="${method.icon}" aria-hidden="true"></svg>
        </div>
        <h3 style="margin:0;">${method.name}</h3>
      </div>
      <button class="close-detail-pill" id="closeDetailPill" type="button" aria-label="Fechar detalhes do método">Fechar</button>
    </div>
    <div class="detail-meta">
      <div class="meta-item">
        <span class="meta-label">Proporção</span>
        <span class="meta-value">1:${method.ratio}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">Moagem</span>
        <span class="meta-value">${method.grind}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">Temperatura</span>
        <span class="meta-value">${method.temp}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">Tempo</span>
        <span class="meta-value">${method.time}</span>
      </div>
    </div>
    <p>${method.tip}</p>
    <button class="btn-use-calc" id="btnUseCalc" type="button">Usar na calculadora →</button>
  `;

  detailPanel.hidden = false;
  detailPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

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
  const method = METHODS.find((m) => m.id === methodId);
  for (const option of select.options) {
    if (option.dataset.name === method.name) {
      select.value = option.value;
      break;
    }
  }
  calculate();
  document.getElementById("calculadora").scrollIntoView({ behavior: "smooth", block: "start" });
  closeDetailPanel();
}

detailPanel.addEventListener("click", (e) => {
  if (e.target === detailPanel || e.target.closest(".close-detail-pill")) closeDetailPanel();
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
const intensityIndicator = document.getElementById("intensityIndicator");
const quickBtns = document.querySelectorAll(".quick-btn");

function formatRatio(value) {
  if (Number.isInteger(value)) return value.toString();
  return value.toFixed(2).replace(".", ",");
}

function calculate() {
  const method = METHODS.find((m) => m.ratio === Number(calcMethod.value));
  if (!method) return;

  const water = Number(calcWater.value);
  if (!water || water <= 0) {
    calcResult.textContent = "— g";
    calcWaterResult.textContent = "— ml";
    calcRatioResult.textContent = "—";
    calcGrindResult.textContent = "—";
    intensityIndicator.hidden = true;
    return;
  }

  const intensity = calcIntensity.value;
  const multiplier = INTENSITY_MULTIPLIER[intensity];
  const effectiveRatio = method.ratio * multiplier;

  const grams = water / effectiveRatio;
  const ratioDisplay = `1:${formatRatio(effectiveRatio)}`;

  calcResult.textContent = grams.toFixed(1).replace(".", ",") + " g";
  calcWaterResult.textContent = water.toFixed(0).replace(".", ",") + " ml";
  calcRatioResult.textContent = ratioDisplay;
  calcGrindResult.textContent = method.grind;

  // Deixa claro quando a intensidade alterou a proporção
  intensityIndicator.hidden = intensity === "equilibrado";
}

function setWater(ml) {
  calcWater.value = ml;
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
      <div class="recipe-body">
        <div class="recipe-header">
          <div class="recipe-header-line">
            <div class="recipe-icon-badge">
              <svg data-lucide="${recipe.icon}" aria-hidden="true"></svg>
            </div>
            <span class="recipe-tag">${recipe.tag}</span>
          </div>
          <h3 style="margin:0;">${recipe.name}</h3>
        </div>
        <p>${recipe.desc}</p>
        <hr class="recipe-divider">
        <div class="ingredients" id="ings-${recipe.id}">
          ${recipe.ingredients
            .map(
              (ing, i) =>
                `<label class="ingredient"><input type="checkbox" data-idx="${i}"><span>${ing}</span></label>`
            )
            .join("")}
        </div>
        <div class="recipe-progress" id="progress-${recipe.id}">
          <span>0 de ${recipe.ingredients.length} separados</span>
          <div class="progress-bar"><div class="progress-fill" id="progressFill-${recipe.id}" style="width: 0%"></div></div>
        </div>
        <div class="recipe-actions">
          <button class="btn-steps" data-id="${recipe.id}" type="button">Ver modo de preparo</button>
        </div>
        <ul class="steps" id="steps-${recipe.id}">
          ${recipe.steps.map((s) => `<li>${s}</li>`).join("")}
        </ul>
        <p class="recipe-note" id="note-${recipe.id}">Todos os ingredientes já separados!</p>
      </div>
    `;

    const toggle = card.querySelector(".btn-steps");
    const stepsEl = card.querySelector(`#steps-${recipe.id}`);
    const noteEl = card.querySelector(`#note-${recipe.id}`);
    const progressEl = card.querySelector(`#progress-${recipe.id} > span`);
    const progressFill = card.querySelector(`#progressFill-${recipe.id}`);
    const checkboxes = card.querySelectorAll(".ingredient input");
    const recipeId = recipe.id;

    // Restaura estado salvo
    const saved = loadRecipeState(recipeId);
    if (saved) {
      checkboxes.forEach((cb, i) => {
        if (saved[i]) cb.checked = true;
      });
    }
    updateProgress(checkboxes, progressEl, progressFill, noteEl);

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    toggle.addEventListener("click", () => {
      const open = stepsEl.classList.toggle("open");
      toggle.textContent = open ? "Ocultar modo de preparo" : "Ver modo de preparo";
      toggle.classList.toggle("open", open);
    });

    checkboxes.forEach((cb) => {
      cb.addEventListener("change", () => {
        const checked = Array.from(checkboxes).map((c) => c.checked);
        saveRecipeState(recipeId, checked);
        updateProgress(checkboxes, progressEl, progressFill, noteEl);
      });
    });

    recipeGrid.appendChild(card);
  });
}

function updateProgress(checkboxes, progressEl, progressFill, noteEl) {
  const total = checkboxes.length;
  const done = Array.from(checkboxes).filter((c) => c.checked).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  progressEl.textContent = `${done} de ${total} separados`;
  progressFill.style.width = `${pct}%`;
  noteEl.classList.toggle("show", done === total && total > 0);
  checkboxes.forEach((cb) => {
    cb.closest(".ingredient").classList.toggle("done", cb.checked);
  });
}

// ---------------------------------------------------------------------------
// Tema claro / escuro
// ---------------------------------------------------------------------------
const themeToggle = document.getElementById("themeToggle");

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
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});

const categoryNames = {
  biology: "生物",
  science: "科學",
  geography: "地理",
  technology: "科技",
  countries: "國家",
  history: "歷史",
  space: "天文",
  psychology: "心理",
  food: "飲食"
};

let allFacts = [];
let selectedFolder = "all";
let currentFact = null;

// 深色模式初始化與切換
function initTheme() {
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = savedTheme ? savedTheme === "dark" : prefersDark;
  document.body.classList.toggle("dark", isDark);
  updateThemeIcon(isDark);
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateThemeIcon(isDark);
}

function updateThemeIcon(isDark) {
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = isDark ? "☀️" : "🌙";
}

function getDayOfYear() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now - start) / (1000 * 60 * 60 * 24));
}

function getTodayLabel() {
  const now = new Date();
  return `${now.getFullYear()} 年 ${now.getMonth() + 1} 月 ${now.getDate()} 日 ・ 今日知識`;
}

function renderFact(data, badgeText) {
  const card = document.getElementById("factCard");
  card.classList.add("fade");

  setTimeout(() => {
    currentFact = data;
    if (badgeText) {
      document.getElementById("todayDate").textContent = badgeText;
    }
    document.getElementById("factCategory").textContent = `# ${data.category}`;
    document.getElementById("factTitle").textContent = data.title;
    document.getElementById("factDetail").textContent = data.detail;

    const imgEl = document.getElementById("factImage");
    if (data.image) {
      imgEl.src = data.image;
      imgEl.classList.remove("hidden");
    } else {
      imgEl.classList.add("hidden");
      imgEl.removeAttribute("src");
    }
    card.classList.remove("fade");
  }, 120);
}

function renderFilterButtons() {
  const bar = document.getElementById("filterBar");
  const folders = ["all", ...new Set(allFacts.map(f => f.folder))];
  bar.innerHTML = folders.map(folder => {
    const label = folder === "all" ? "全部" : (categoryNames[folder] || folder);
    const activeClass = folder === selectedFolder ? "active" : "";
    return `<button class="filter-btn ${activeClass}" onclick="selectCategory('${folder}')">${label}</button>`;
  }).join("");
}

function selectCategory(folder) {
  selectedFolder = folder;
  renderFilterButtons();
  if (folder === "all" && allFacts.length > 0) {
    const todayPick = allFacts[getDayOfYear() % allFacts.length];
    renderFact(todayPick, getTodayLabel());
  } else {
    showRandomFact();
  }
}

function showRandomFact() {
  const pool = selectedFolder === "all"
    ? allFacts
    : allFacts.filter(f => f.folder === selectedFolder);
  if (pool.length === 0) return;

  const candidates = pool.length > 1 ? pool.filter(f => f !== currentFact) : pool;
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  const catLabel = selectedFolder === "all" ? "隨機探索" : `${categoryNames[selectedFolder] || selectedFolder}精選`;
  renderFact(pick, `🎲 ${catLabel}`);
}

function copyFact() {
  if (!currentFact) return;
  const text = `【每日小知識】${currentFact.title}\n${currentFact.detail}`;
  navigator.clipboard.writeText(text).then(() => {
    const toast = document.getElementById("toast");
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
  });
}

async function init() {
  initTheme();
  document.getElementById("todayDate").textContent = getTodayLabel();
  try {
    const res = await fetch("index.json", { cache: "no-store" });
    if (!res.ok) throw new Error("找不到 index.json");
    const paths = await res.json();

    const results = await Promise.all(
      paths.map(async (p) => {
        const folder = p.replace("facts/", "").replace(".json", "");
        const fileRes = await fetch(p, { cache: "no-store" });
        const list = await fileRes.json();
        return list.map(item => ({ ...item, folder }));
      })
    );

    allFacts = results.flat();
    renderFilterButtons();

    if (allFacts.length > 0) {
      const todayPick = allFacts[getDayOfYear() % allFacts.length];
      renderFact(todayPick, getTodayLabel());
    }
  } catch (err) {
    document.getElementById("factTitle").textContent = "無法載入題庫";
    document.getElementById("factDetail").textContent = "請確認 index.json 與各分類 JSON 格式是否正確。";
  }
}

init();

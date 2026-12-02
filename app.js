(() => {
  "use strict";

  const STORAGE_KEY = "orbit-productivity-v1";
  const defaultCategories = ["Personal", "Work", "Ideas", "Wellness"];
  const iconPaths = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    "check-square": '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 2.5 2.5L16 9"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 11h18"/>',
    "circle-check": '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
    "calendar-days": '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 11h18M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/>',
    sparkles: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14ZM5 3l.7 1.3L7 5l-1.3.7L5 7l-.7-1.3L3 5l1.3-.7L5 3Z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.9Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    moon: '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="m18 6-12 12M6 6l12 12"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="m16 3 5 5-4 1-4 4-1 5-2-2-4 4-2-2 4-4-2-2 5-1 4-4 1-4Z"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    edit: '<path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
    flame: '<path d="M12 22c4.4 0 7-3 7-7 0-3-2-5-4-7 0 3-2 4-2 4 0-5-4-8-4-8 1 5-4 7-4 12 0 3.5 2.6 6 7 6Z"/><path d="M12 22c-2 0-3-1.3-3-3s1-2.5 2-3c0 1 1 2 1 2s2-1 2-3c1 1 2 2.2 2 4s-1 3-4 3Z"/>'
  };
  const icon = (name, className = "") => `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.sparkles}</svg>`;
  const todayKey = (date = new Date()) => {
    const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return localDate.toISOString().slice(0, 10);
  };
  const addDays = (days, from = new Date()) => {
    const result = new Date(from);
    result.setDate(result.getDate() + days);
    return todayKey(result);
  };
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
  const makeId = () => window.crypto?.randomUUID?.() || `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  const sampleTasks = () => [
    { id: makeId(), title: "Plan the week with intention", description: "Choose the three things that will make this week feel meaningful.", dueDate: todayKey(), priority: "high", category: "Personal", tags: ["planning", "mindful"], completed: false, pinned: true, createdAt: Date.now() - 172800000 },
    { id: makeId(), title: "Share the project progress", description: "Put together a concise update and send it to the team.", dueDate: todayKey(), priority: "medium", category: "Work", tags: ["team"], completed: false, pinned: false, createdAt: Date.now() - 86400000 },
    { id: makeId(), title: "Take a proper lunch break", description: "", dueDate: todayKey(), priority: "low", category: "Wellness", tags: [], completed: false, pinned: false, createdAt: Date.now() - 3600000 },
    { id: makeId(), title: "Explore a new idea", description: "Capture a few rough thoughts without overthinking them.", dueDate: addDays(2), priority: "medium", category: "Ideas", tags: ["creative"], completed: false, pinned: false, createdAt: Date.now() - 1800000 },
    { id: makeId(), title: "Review notes from last month", description: "", dueDate: addDays(-1), priority: "urgent", category: "Work", tags: ["review"], completed: false, pinned: false, createdAt: Date.now() - 259200000 },
    { id: makeId(), title: "Make time for a quiet walk", description: "", dueDate: addDays(-2), priority: "low", category: "Wellness", tags: [], completed: true, pinned: false, createdAt: Date.now() - 345600000, completedAt: Date.now() - 86400000 }
  ];

  const loadState = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return { tasks: sampleTasks(), categories: [...defaultCategories], theme: "dark", fresh: true };
      const parsed = JSON.parse(saved);
      if (!parsed || !Array.isArray(parsed.tasks)) throw new Error("Saved task data has an unexpected format.");
      const categories = Array.isArray(parsed.categories) ? parsed.categories.filter((item) => typeof item === "string") : [...defaultCategories];
      return {
        tasks: parsed.tasks.filter((task) => task && typeof task.id === "string" && typeof task.title === "string").map((task) => ({
          priority: "medium", category: "Personal", tags: [], completed: false, pinned: false, ...task
        })),
        categories: [...new Set([...defaultCategories, ...categories])],
        theme: parsed.theme === "light" ? "light" : "dark"
      };
    } catch (error) {
      console.error("Could not load saved Orbit data:", error);
      return { tasks: sampleTasks(), categories: [...defaultCategories], theme: "dark", loadError: true };
    }
  };

  const state = loadState();
  const ui = { view: "dashboard", search: "", priority: "all", sort: "due", month: new Date(new Date().getFullYear(), new Date().getMonth(), 1), selectedDate: todayKey(), focus: false };
  const mainContent = document.getElementById("mainContent");
  const taskDialog = document.getElementById("taskDialog");
  const taskForm = document.getElementById("taskForm");
  const categoryDialog = document.getElementById("categoryDialog");
  let toastTimer;
  let undoTimer;
  let undoTask = null;
  let toastCounter = 0;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ tasks: state.tasks, categories: state.categories, theme: state.theme }));
      return true;
    } catch (error) {
      console.error("Could not save Orbit data:", error);
      showToast("Your changes could not be saved in this browser.", "error");
      return false;
    }
  }

  function showToast(message, type = "success", actionLabel = "", action = null) {
    const region = document.getElementById("toastRegion");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-mark">${type === "error" ? "!" : "✓"}</span><span class="toast-message">${escapeHtml(message)}</span>${actionLabel ? `<button class="toast-action" data-toast-action="${toastCounter}">${escapeHtml(actionLabel)}</button>` : ""}<button class="toast-close" aria-label="Dismiss notification">×</button>`;
    const token = toastCounter++;
    region.replaceChildren(toast);
    const dismiss = () => {
      toast.classList.add("toast-leaving");
      window.setTimeout(() => toast.remove(), 220);
    };
    toast.querySelector(".toast-close").addEventListener("click", dismiss);
    if (actionLabel && action) toast.querySelector(`[data-toast-action="${token}"]`).addEventListener("click", () => { action(); dismiss(); });
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(dismiss, actionLabel ? 6500 : 3200);
  }

  const dateLabel = (dateString, options = { month: "short", day: "numeric" }) => {
    if (!dateString) return "No due date";
    const date = new Date(`${dateString}T12:00:00`);
    return Number.isNaN(date.getTime()) ? "No due date" : new Intl.DateTimeFormat("en", options).format(date);
  };
  const isOverdue = (task) => !task.completed && task.dueDate && task.dueDate < todayKey();
  const pendingTasks = () => state.tasks.filter((task) => !task.completed);
  const completionRate = () => state.tasks.length ? Math.round((state.tasks.filter((task) => task.completed).length / state.tasks.length) * 100) : 0;
  const getGreeting = () => {
    const hour = new Date().getHours();
    return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  };

  function taskMatches(task) {
    const query = ui.search.trim().toLowerCase();
    const searchable = [task.title, task.description, task.category, ...(task.tags || [])].join(" ").toLowerCase();
    return (!query || searchable.includes(query)) && (ui.priority === "all" || task.priority === ui.priority);
  }

  function sortTasks(tasks) {
    const priorities = { urgent: 0, high: 1, medium: 2, low: 3 };
    return [...tasks].sort((a, b) => {
      if (a.pinned !== b.pinned) return Number(b.pinned) - Number(a.pinned);
      if (ui.sort === "priority") return priorities[a.priority] - priorities[b.priority];
      if (ui.sort === "created") return (b.createdAt || 0) - (a.createdAt || 0);
      if (ui.sort === "title") return a.title.localeCompare(b.title);
      return (a.dueDate || "9999-12-31").localeCompare(b.dueDate || "9999-12-31");
    });
  }

  function taskCard(task) {
    const overdue = isOverdue(task);
    const dueClass = overdue ? "due-overdue" : task.dueDate === todayKey() && !task.completed ? "due-today" : "";
    const priority = task.priority || "medium";
    const tags = (task.tags || []).slice(0, 3).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
    const description = task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : "";
    return `<article class="task-card ${task.completed ? "task-completed" : ""} ${task.pinned ? "task-pinned" : ""}" data-task-id="${escapeHtml(task.id)}">
      <button class="task-check ${task.completed ? "is-checked" : ""}" data-action="toggle-task" data-id="${escapeHtml(task.id)}" aria-label="${task.completed ? "Mark incomplete" : "Mark complete"}">${task.completed ? icon("check-square") : ""}</button>
      <div class="task-main"><div class="task-title-row"><h3>${escapeHtml(task.title)}</h3>${task.pinned ? `<span class="pin-indicator" title="Pinned">${icon("pin")}</span>` : ""}</div>${description}<div class="task-meta"><span class="category-dot category-${categoryClass(task.category)}"></span><span>${escapeHtml(task.category || "Personal")}</span><span class="meta-separator">·</span><span class="${dueClass}">${icon("clock")}${escapeHtml(dateLabel(task.dueDate))}${overdue ? " · overdue" : ""}</span><span class="priority-pill priority-${escapeHtml(priority)}">${escapeHtml(priority)}</span>${tags}</div></div>
      <div class="task-actions"><button class="icon-button task-action" data-action="pin-task" data-id="${escapeHtml(task.id)}" aria-label="${task.pinned ? "Unpin task" : "Pin task"}">${icon("pin")}</button><button class="icon-button task-action" data-action="edit-task" data-id="${escapeHtml(task.id)}" aria-label="Edit task">${icon("edit")}</button><button class="icon-button task-action" data-action="duplicate-task" data-id="${escapeHtml(task.id)}" aria-label="Duplicate task">${icon("copy")}</button><button class="icon-button task-action delete-action" data-action="delete-task" data-id="${escapeHtml(task.id)}" aria-label="Delete task">${icon("trash")}</button></div>
    </article>`;
  }

  function categoryClass(category) {
    return (category || "personal").toLowerCase().replace(/[^a-z0-9-]/g, "-");
  }

  function taskList(tasks, emptyTitle = "Nothing on your list yet", emptyCopy = "A fresh page is a lovely place to start.") {
    const sorted = sortTasks(tasks.filter(taskMatches));
    if (!sorted.length) return `<div class="empty-state"><div class="empty-icon">${icon("check-square")}</div><h3>${escapeHtml(ui.search ? "No tasks found" : emptyTitle)}</h3><p>${escapeHtml(ui.search ? "Try a different search or filter." : emptyCopy)}</p><button class="button button-primary" data-action="new-task">${icon("plus")} Add a task</button></div>`;
    return `<div class="task-list">${sorted.map(taskCard).join("")}</div>`;
  }

  function heading(eyebrow, title, copy, actions = "") {
    return `<div class="page-heading"><div><p class="eyebrow">${escapeHtml(eyebrow)}</p><h1>${title}</h1>${copy ? `<p class="page-copy">${copy}</p>` : ""}</div><div class="heading-actions">${actions}</div></div>`;
  }

  function searchFilterBar() {
    return `<div class="list-toolbar"><div class="priority-filters" role="group" aria-label="Filter by priority"><button class="${ui.priority === "all" ? "filter-active" : ""}" data-filter-priority="all">All</button>${["urgent", "high", "medium", "low"].map((item) => `<button class="${ui.priority === item ? "filter-active" : ""}" data-filter-priority="${item}">${item[0].toUpperCase()}${item.slice(1)}</button>`).join("")}</div><label class="sort-select"><span>Sort by</span><select id="sortTasks"><option value="due" ${ui.sort === "due" ? "selected" : ""}>Due date</option><option value="priority" ${ui.sort === "priority" ? "selected" : ""}>Priority</option><option value="created" ${ui.sort === "created" ? "selected" : ""}>Recently added</option><option value="title" ${ui.sort === "title" ? "selected" : ""}>Name</option></select></label></div>`;
  }

  function renderDashboard() {
    const tasks = pendingTasks();
    const todayTasks = tasks.filter((task) => task.dueDate === todayKey());
    const completed = state.tasks.filter((task) => task.completed).length;
    const rate = completionRate();
    const quote = tasks.length === 0 ? "You made space for everything. Enjoy the breathing room." : rate >= 70 ? "Look at you go. Your steady progress is adding up." : "One thoughtful step at a time. You’re right where you need to be.";
    return `<section class="welcome-panel glass-card"><div class="welcome-copy"><p class="eyebrow">YOUR PERSONAL WORKSPACE</p><h1>${getGreeting()},<br><span>let’s make today count.</span></h1><p>${escapeHtml(quote)}</p><button class="button button-primary" data-action="new-task">${icon("plus")} Create a task</button></div><div class="welcome-art" aria-hidden="true"><div class="orbit-ring ring-one"></div><div class="orbit-ring ring-two"></div><div class="orbit-core"><span>✦</span></div><div class="orbit-dot"></div></div><div class="date-chip">${icon("calendar")} ${escapeHtml(dateLabel(todayKey(), { weekday: "long", month: "long", day: "numeric" }))}</div></section>
      <section class="stats-grid" aria-label="Task summary">
        <article class="stat-card glass-card"><div class="stat-icon stat-violet">${icon("check-square")}</div><span class="stat-label">Total tasks</span><strong>${state.tasks.length}</strong><span class="stat-foot">${tasks.length} still in motion</span><div class="stat-spark spark-violet"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
        <article class="stat-card glass-card"><div class="stat-icon stat-mint">${icon("circle-check")}</div><span class="stat-label">Completed</span><strong>${completed}</strong><span class="stat-foot">Every finish counts</span><div class="stat-spark spark-mint"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
        <article class="stat-card glass-card"><div class="stat-icon stat-amber">${icon("clock")}</div><span class="stat-label">Due today</span><strong>${todayTasks.length}</strong><span class="stat-foot">One day, one step at a time</span><div class="stat-spark spark-amber"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
        <article class="stat-card glass-card"><div class="stat-icon stat-rose">${icon("flame")}</div><span class="stat-label">Overdue</span><strong>${tasks.filter(isOverdue).length}</strong><span class="stat-foot">A gentle nudge to revisit</span><div class="stat-spark spark-rose"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
      </section>
      <section class="dashboard-grid"><div class="section-panel glass-card"><div class="section-heading"><div><p class="eyebrow">STAY IN YOUR FLOW</p><h2>Today’s focus <span class="heading-count">${todayTasks.length}</span></h2></div><button class="text-link" data-view="today">See all ${icon("arrow")}</button></div>${taskList(todayTasks, "A clear day ahead", "Nothing due today. Add something whenever you're ready.")}</div>
      <aside class="right-column"><div class="progress-panel glass-card"><div class="section-heading"><div><p class="eyebrow">YOUR MOMENTUM</p><h2>Progress</h2></div>${icon("sparkles", "muted-icon")}</div><div class="progress-content"><div class="progress-ring" style="--progress:${rate * 3.6}deg"><div><strong>${rate}%</strong><span>complete</span></div></div><div class="progress-copy"><strong>${completed} of ${state.tasks.length}</strong><span>tasks completed</span><p>${escapeHtml(quote)}</p></div></div></div>
      <div class="up-next-panel glass-card"><div class="section-heading"><div><p class="eyebrow">COMING UP</p><h2>Next in orbit</h2></div><button class="text-link" data-view="upcoming">View ${icon("arrow")}</button></div>${taskList(tasks.filter((task) => task.dueDate > todayKey()).slice(0, 2), "All caught up", "Your upcoming plans will appear here.")}</div>
      <div class="up-next-panel glass-card"><div class="section-heading"><div><p class="eyebrow">A MOMENT TO CELEBRATE</p><h2>Recent wins</h2></div><button class="text-link" data-view="completed">History ${icon("arrow")}</button></div>${taskList(state.tasks.filter((task) => task.completed).sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0)).slice(0, 2), "Your wins will be here", "Complete a task and take a moment to notice.")}</div></aside></section>`;
  }

  function renderTaskView(view) {
    const pending = pendingTasks();
    const configs = {
      tasks: ["YOUR WORKSPACE", "All tasks", "Everything you’re working on, gathered in one place.", state.tasks, "A little room to begin", "Add your first task and let the momentum build."],
      today: ["DAILY FOCUS", "Today", "A gentle plan for the day in front of you.", pending.filter((task) => task.dueDate === todayKey()), "A clear day ahead", "Nothing due today. Enjoy the space or add a new intention."],
      upcoming: ["LOOKING AHEAD", "Upcoming", "A clear view of what’s coming next.", pending.filter((task) => task.dueDate > todayKey()).sort((a, b) => a.dueDate.localeCompare(b.dueDate)), "Nothing on the horizon", "Add a due date to a task and it will find its way here."],
      completed: ["LOOK HOW FAR YOU’VE COME", "Completed", "A history of the things you’ve brought across the finish line.", state.tasks.filter((task) => task.completed).sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0)), "Your next win is waiting", "Complete a task and it will be remembered here."]
    };
    const [eyebrow, title, copy, tasks, emptyTitle, emptyCopy] = configs[view];
    const actions = `<button class="button button-primary" data-action="new-task">${icon("plus")} New task</button>`;
    return `${heading(eyebrow, title, copy, actions)}<section class="section-panel glass-card full-panel">${searchFilterBar()}${taskList(tasks, emptyTitle, emptyCopy)}</section>`;
  }

  function renderCategories() {
    const actions = `<button class="button button-primary" data-action="new-category">${icon("plus")} New category</button>`;
    const cards = state.categories.map((category, index) => {
      const items = state.tasks.filter((task) => task.category === category);
      const done = items.filter((task) => task.completed).length;
      return `<button class="category-card glass-card" data-category="${escapeHtml(category)}"><span class="category-symbol category-${categoryClass(category)}">${icon(["layers", "chart", "sparkles", "sun"][index % 4])}</span><span class="category-card-copy"><strong>${escapeHtml(category)}</strong><span>${items.length} ${items.length === 1 ? "task" : "tasks"} · ${done} completed</span></span><span class="category-arrow">${icon("arrow")}</span><span class="category-progress"><i style="width:${items.length ? Math.round(done / items.length * 100) : 0}%"></i></span></button>`;
    }).join("");
    return `${heading("FIND YOUR FLOW", "Categories", "A little structure makes room for a lot of clarity.", actions)}<section class="category-grid">${cards}</section><section class="section-panel glass-card category-detail" id="categoryDetail"><div class="section-heading"><div><p class="eyebrow">YOUR COLLECTIONS</p><h2>All categories</h2></div></div>${state.categories.length ? `<div class="category-list">${state.categories.map((category) => `<button class="category-row" data-category="${escapeHtml(category)}"><span class="category-dot category-${categoryClass(category)}"></span>${escapeHtml(category)}<span>${state.tasks.filter((task) => task.category === category && !task.completed).length} active</span>${icon("arrow")}</button>`).join("")}</div>` : `<p class="page-copy">Add a category to organize your tasks.</p>`}</section>`;
  }

  function renderCalendar() {
    const monthStart = new Date(ui.month.getFullYear(), ui.month.getMonth(), 1);
    const firstDay = monthStart.getDay();
    const daysInMonth = new Date(ui.month.getFullYear(), ui.month.getMonth() + 1, 0).getDate();
    const monthTitle = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(monthStart);
    let cells = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => `<span class="calendar-weekday">${day}</span>`).join("");
    for (let blank = 0; blank < firstDay; blank += 1) cells += '<span class="calendar-day calendar-blank" aria-hidden="true"></span>';
    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = todayKey(new Date(ui.month.getFullYear(), ui.month.getMonth(), day));
      const count = pendingTasks().filter((task) => task.dueDate === date).length;
      cells += `<button class="calendar-day ${date === todayKey() ? "is-today" : ""} ${date === ui.selectedDate ? "is-selected" : ""}" data-date="${date}" aria-label="${escapeHtml(dateLabel(date, { weekday: "long", month: "long", day: "numeric" }))}${count ? `, ${count} tasks` : ""}"><span>${day}</span>${count ? `<i class="calendar-dots">${Array.from({ length: Math.min(count, 3) }, () => "<b></b>").join("")}</i>` : ""}</button>`;
    }
    const selected = pendingTasks().filter((task) => task.dueDate === ui.selectedDate);
    return `${heading("MAKE SPACE FOR WHAT MATTERS", "Calendar", "A month at a glance, with your plans right where they belong.")}<section class="calendar-layout"><div class="calendar-panel glass-card"><div class="calendar-toolbar"><button class="icon-button" data-action="calendar-prev" aria-label="Previous month">‹</button><h2>${escapeHtml(monthTitle)}</h2><button class="icon-button" data-action="calendar-next" aria-label="Next month">›</button><button class="calendar-today" data-action="calendar-today">Today</button></div><div class="calendar-grid">${cells}</div></div><aside class="section-panel glass-card selected-day-panel"><p class="eyebrow">YOUR DAY</p><h2>${escapeHtml(dateLabel(ui.selectedDate, { weekday: "long", month: "long", day: "numeric" }))}</h2><button class="button button-soft" data-action="new-task">${icon("plus")} Add to this day</button>${taskList(selected, "Nothing planned", "A little breathing room can be a good thing.")}</aside></section>`;
  }

  function renderStatistics() {
    const total = state.tasks.length;
    const completed = state.tasks.filter((task) => task.completed).length;
    const priorities = ["urgent", "high", "medium", "low"];
    const categories = state.categories.map((category) => ({ name: category, total: state.tasks.filter((task) => task.category === category).length }));
    const weekdayTasks = Array.from({ length: 7 }, (_, index) => {
      const date = addDays(index - 6);
      return { date, count: state.tasks.filter((task) => task.completed && task.completedAt && todayKey(new Date(task.completedAt)) === date).length };
    });
    const maxDay = Math.max(1, ...weekdayTasks.map((day) => day.count));
    return `${heading("A MOMENT TO REFLECT", "Your insights", "A thoughtful look at your progress. Every small step matters.")}<section class="stats-grid insight-stats"><article class="stat-card glass-card"><div class="stat-icon stat-violet">${icon("check-square")}</div><span class="stat-label">Tasks created</span><strong>${total}</strong><span class="stat-foot">All time in this workspace</span></article><article class="stat-card glass-card"><div class="stat-icon stat-mint">${icon("circle-check")}</div><span class="stat-label">Completion rate</span><strong>${completionRate()}<small>%</small></strong><span class="stat-foot">${completed} tasks crossed off</span></article><article class="stat-card glass-card"><div class="stat-icon stat-amber">${icon("flame")}</div><span class="stat-label">Still in motion</span><strong>${pendingTasks().length}</strong><span class="stat-foot">No rush, just progress</span></article><article class="stat-card glass-card"><div class="stat-icon stat-rose">${icon("clock")}</div><span class="stat-label">Overdue</span><strong>${pendingTasks().filter(isOverdue).length}</strong><span class="stat-foot">Ready when you are</span></article></section><section class="insights-grid"><div class="section-panel glass-card"><div class="section-heading"><div><p class="eyebrow">COMPLETED TASKS</p><h2>Your last seven days</h2></div></div><div class="bar-chart">${weekdayTasks.map((day) => `<div class="bar-column"><span class="bar-value">${day.count || ""}</span><div class="bar-track"><i style="height:${day.count ? Math.max(8, day.count / maxDay * 100) : 3}%"></i></div><span class="bar-label">${escapeHtml(new Intl.DateTimeFormat("en", { weekday: "short" }).format(new Date(`${day.date}T12:00:00`)))}</span></div>`).join("")}</div><p class="chart-caption">A record of tasks you completed, based on the activity saved on this device.</p></div><div class="section-panel glass-card"><div class="section-heading"><div><p class="eyebrow">WHERE YOUR TASKS LIVE</p><h2>By category</h2></div></div><div class="breakdown-list">${categories.map((category) => `<div class="breakdown-row"><div><span class="category-dot category-${categoryClass(category.name)}"></span><span>${escapeHtml(category.name)}</span><strong>${category.total}</strong></div><div class="breakdown-track"><i style="width:${total ? category.total / total * 100 : 0}%"></i></div></div>`).join("")}</div><div class="priority-breakdown"><p class="eyebrow">PRIORITIES</p>${priorities.map((priority) => `<span class="priority-line"><i class="priority-dot priority-${priority}"></i>${priority}<strong>${state.tasks.filter((task) => task.priority === priority).length}</strong></span>`).join("")}</div></div></section>`;
  }

  function renderDeveloper() {
    const socials = [
      ["GitHub", "github.com/bheesham057", "https://github.com/bheesham057", "GH", "social-github"],
      ["Facebook", "facebook.com/bheesham057", "https://www.facebook.com/bheesham057", "f", "social-facebook"],
      ["Instagram", "@bheesham057", "https://www.instagram.com/bheesham057", "◎", "social-instagram"],
      ["TikTok", "@bheesham057", "https://www.tiktok.com/@bheesham057", "♪", "social-tiktok"],
      ["YouTube", "@bheesham057", "https://www.youtube.com/@bheesham057", "▶", "social-youtube"]
    ];
    return `<section class="developer-hero glass-card"><div class="developer-glow" aria-hidden="true"></div><div class="developer-avatar" aria-label="Profile image placeholder">BS<span>✦</span></div><div class="developer-identity"><p class="eyebrow">THE PERSON BEHIND THE PIXELS</p><p class="developer-brand">DEV BY <span>BHEES​​HAM057</span></p><h1>Bheesham Shastri</h1><p class="developer-handle">@bheesham057</p><p class="developer-intro">Hello, and welcome. I’m Bheesham — the developer behind this little space for thoughtful productivity. Orbit is designed to make planning feel lighter and progress feel a little more human.</p><a class="button button-primary" href="https://github.com/bheesham057" target="_blank" rel="noopener noreferrer">${icon("arrow")} Visit my GitHub</a></div><div class="developer-decoration" aria-hidden="true"><span>✳</span><i></i><b></b></div></section><section class="developer-section"><div class="section-heading"><div><p class="eyebrow">FIND ME AROUND THE WEB</p><h2>Let’s connect</h2></div></div><div class="social-grid">${socials.map(([name, label, url, symbol, color]) => `<a class="social-card glass-card" href="${url}" target="_blank" rel="noopener noreferrer"><span class="social-mark ${color}">${symbol}</span><span><strong>${name}</strong><small>${label}</small></span>${icon("arrow", "social-arrow")}</a>`).join("")}</div></section><section class="developer-info-grid"><article class="section-panel glass-card"><p class="eyebrow">A LITTLE ABOUT THIS PROJECT</p><h2>Thoughtful tools, made with care.</h2><p>Orbit is a personal productivity app built to help make everyday tasks easier to see, shape, and finish. Your tasks stay in your browser, so your workspace remains yours.</p><div class="tech-chips"><span>HTML</span><span>CSS</span><span>JavaScript</span><span>Local storage</span></div></article><article class="section-panel glass-card"><p class="eyebrow">THE DEVELOPER</p><h2>Built by Bheesham Shastri</h2><p>This page shares the developer-provided profile links and project context. No personal milestones or credentials are assumed.</p><a class="text-link" href="https://github.com/bheesham057" target="_blank" rel="noopener noreferrer">Explore the GitHub profile ${icon("arrow")}</a></article></section>`;
  }

  function renderSettings() {
    const taskCount = state.tasks.length;
    return `${heading("MAKE IT YOURS", "Settings", "Your workspace, your rhythm. Adjust it to feel like you.")}<section class="settings-layout"><div class="section-panel glass-card settings-panel"><p class="eyebrow">APPEARANCE</p><h2>A little atmosphere</h2><p>Choose the look that feels right for your space.</p><div class="theme-options"><button class="theme-option ${state.theme === "dark" ? "theme-option-active" : ""}" data-set-theme="dark"><span class="theme-preview theme-preview-dark"><i></i><i></i><i></i></span><strong>Midnight glass</strong><span>Dark</span></button><button class="theme-option ${state.theme === "light" ? "theme-option-active" : ""}" data-set-theme="light"><span class="theme-preview theme-preview-light"><i></i><i></i><i></i></span><strong>Morning mist</strong><span>Light</span></button></div></div><div class="section-panel glass-card settings-panel"><p class="eyebrow">YOUR DATA</p><h2>Take it with you</h2><p>Your tasks are stored in this browser. Download a backup or restore a previous one.</p><div class="settings-actions"><button class="button button-soft" data-action="export">${icon("download")} Export backup</button><button class="button button-soft" data-action="import">${icon("upload")} Import backup</button><button class="button button-soft" data-action="new-category">${icon("plus")} Add category</button></div><p class="settings-note">${taskCount} ${taskCount === 1 ? "task" : "tasks"} · ${state.categories.length} categories saved on this device</p></div><div class="section-panel glass-card settings-panel danger-panel"><p class="eyebrow">A FRESH START</p><h2>Clear completed tasks</h2><p>Remove completed items from your workspace. This can’t be undone.</p><button class="button button-danger" data-action="clear-completed" ${state.tasks.some((task) => task.completed) ? "" : "disabled"}>${icon("trash")} Clear completed tasks</button></div><div class="section-panel glass-card settings-panel"><p class="eyebrow">A FEW SHORTCUTS</p><h2>Move a little quicker</h2><div class="shortcut-row"><span>Create a task</span><kbd>N</kbd></div><div class="shortcut-row"><span>Search tasks</span><kbd>⌘ K</kbd></div><div class="shortcut-row"><span>Close a dialog</span><kbd>Esc</kbd></div></div></section>`;
  }

  const viewTitles = { dashboard: "Overview", tasks: "All tasks", today: "Today", upcoming: "Upcoming", completed: "Completed", calendar: "Calendar", categories: "Categories", statistics: "Insights", developer: "Dev by Bheesham057", settings: "Settings" };
  function render() {
    const renderers = { dashboard: renderDashboard, tasks: () => renderTaskView("tasks"), today: () => renderTaskView("today"), upcoming: () => renderTaskView("upcoming"), completed: () => renderTaskView("completed"), calendar: renderCalendar, categories: renderCategories, statistics: renderStatistics, developer: renderDeveloper, settings: renderSettings };
    if (!renderers[ui.view]) ui.view = "dashboard";
    document.body.dataset.theme = state.theme;
    document.body.classList.toggle("focus-mode", ui.focus);
    const focusBanner = ui.focus ? `<div class="focus-mode-banner">${icon("flame")} Focus mode is on <button data-action="focus">Exit focus mode</button></div>` : "";
    mainContent.innerHTML = `${focusBanner}${renderers[ui.view]()}`;
    document.getElementById("breadcrumbCurrent").textContent = viewTitles[ui.view];
    document.querySelectorAll("[data-view]").forEach((button) => button.classList.toggle("active", button.dataset.view === ui.view));
    document.getElementById("navTaskCount").textContent = pendingTasks().length;
    document.getElementById("navTodayCount").textContent = pendingTasks().filter((task) => task.dueDate === todayKey()).length || "";
    document.querySelector(".theme-toggle").innerHTML = icon(state.theme === "dark" ? "sun" : "moon");
    document.querySelector(".theme-toggle").setAttribute("aria-label", `Switch to ${state.theme === "dark" ? "light" : "dark"} theme`);
    document.getElementById("globalSearch").value = ui.search;
    document.getElementById("sidebar").classList.remove("sidebar-open");
    document.getElementById("mobileScrim").classList.remove("scrim-visible");
  }

  function openTaskDialog(task = null, defaults = {}) {
    taskForm.reset();
    document.getElementById("taskId").value = task?.id || "";
    document.getElementById("taskTitle").value = task?.title || "";
    document.getElementById("taskDescription").value = task?.description || "";
    document.getElementById("taskDueDate").value = task?.dueDate || defaults.dueDate || "";
    document.getElementById("taskPriority").value = task?.priority || "medium";
    document.getElementById("taskTags").value = (task?.tags || []).join(", ");
    const categorySelect = document.getElementById("taskCategory");
    categorySelect.innerHTML = state.categories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("");
    categorySelect.value = task?.category || defaults.category || state.categories[0] || "";
    document.getElementById("taskDialogTitle").textContent = task ? "Edit task" : "Create a task";
    document.getElementById("taskSubmitLabel").textContent = task ? "Save changes" : "Create task";
    taskDialog.showModal();
    window.setTimeout(() => document.getElementById("taskTitle").focus(), 30);
  }

  function setView(view) {
    if (view === "dashboard" || viewTitles[view]) {
      ui.view = view;
      ui.priority = "all";
      render();
      mainContent.focus({ preventScroll: true });
    }
  }

  function toggleTask(id) {
    const task = state.tasks.find((item) => item.id === id);
    if (!task) return;
    task.completed = !task.completed;
    if (task.completed) task.completedAt = Date.now();
    else delete task.completedAt;
    saveState();
    render();
    showToast(task.completed ? "A lovely little win. Task completed." : "Task moved back to your list.");
  }

  function deleteTask(id) {
    const index = state.tasks.findIndex((task) => task.id === id);
    if (index < 0) return;
    window.clearTimeout(undoTimer);
    undoTask = { task: state.tasks[index], index };
    state.tasks.splice(index, 1);
    saveState();
    render();
    showToast("Task deleted.", "success", "Undo", () => {
      if (!undoTask) return;
      state.tasks.splice(Math.min(undoTask.index, state.tasks.length), 0, undoTask.task);
      undoTask = null;
      window.clearTimeout(undoTimer);
      saveState();
      render();
      showToast("Task restored.");
    });
    undoTimer = window.setTimeout(() => { undoTask = null; }, 6500);
  }

  function handleAction(action, target) {
    const id = target.dataset.id;
    const task = id ? state.tasks.find((item) => item.id === id) : null;
    if (action === "new-task") {
      const defaults = ui.view === "calendar" ? { dueDate: ui.selectedDate } : {};
      openTaskDialog(null, defaults);
    } else if (action === "toggle-task" && task) toggleTask(id);
    else if (action === "edit-task" && task) openTaskDialog(task);
    else if (action === "delete-task" && task) deleteTask(id);
    else if (action === "pin-task" && task) { task.pinned = !task.pinned; saveState(); render(); showToast(task.pinned ? "Task pinned to the top." : "Task unpinned."); }
    else if (action === "duplicate-task" && task) {
      state.tasks.unshift({ ...task, id: makeId(), title: `${task.title} (copy)`, completed: false, pinned: false, createdAt: Date.now() });
      saveState(); render(); showToast("A copy is ready to go.");
    } else if (action === "theme") { state.theme = state.theme === "dark" ? "light" : "dark"; saveState(); render(); }
    else if (action === "focus") { ui.focus = !ui.focus; render(); }
    else if (action === "menu") { document.getElementById("sidebar").classList.toggle("sidebar-open"); document.getElementById("mobileScrim").classList.toggle("scrim-visible"); }
    else if (action === "calendar-prev") { ui.month = new Date(ui.month.getFullYear(), ui.month.getMonth() - 1, 1); render(); }
    else if (action === "calendar-next") { ui.month = new Date(ui.month.getFullYear(), ui.month.getMonth() + 1, 1); render(); }
    else if (action === "calendar-today") { ui.month = new Date(new Date().getFullYear(), new Date().getMonth(), 1); ui.selectedDate = todayKey(); render(); }
    else if (action === "new-category") { categoryDialog.showModal(); document.getElementById("categoryName").focus(); }
    else if (action === "export") exportData();
    else if (action === "import") document.getElementById("importFile").click();
    else if (action === "clear-completed") clearCompleted();
    else if (action === "close-task-dialog") taskDialog.close();
    else if (action === "close-category-dialog") categoryDialog.close();
  }

  function exportData() {
    const backup = { app: "Orbit", version: 1, exportedAt: new Date().toISOString(), tasks: state.tasks, categories: state.categories };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `orbit-backup-${todayKey()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast("Your backup is ready to keep.");
  }

  function importData(file) {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.tasks) || !parsed.tasks.every((task) => task && typeof task.title === "string")) {
          throw new Error("This file doesn’t look like an Orbit backup.");
        }
        state.tasks = parsed.tasks.map((task) => ({ id: typeof task.id === "string" ? task.id : makeId(), title: task.title.slice(0, 120), description: typeof task.description === "string" ? task.description.slice(0, 500) : "", dueDate: typeof task.dueDate === "string" ? task.dueDate : "", priority: ["low", "medium", "high", "urgent"].includes(task.priority) ? task.priority : "medium", category: typeof task.category === "string" ? task.category : "Personal", tags: Array.isArray(task.tags) ? task.tags.filter((tag) => typeof tag === "string").slice(0, 10) : [], completed: Boolean(task.completed), pinned: Boolean(task.pinned), createdAt: Number(task.createdAt) || Date.now(), ...(task.completedAt ? { completedAt: Number(task.completedAt) || Date.now() } : {}) }));
        const importedCategories = Array.isArray(parsed.categories) ? parsed.categories.filter((item) => typeof item === "string") : [];
        state.categories = [...new Set([...defaultCategories, ...importedCategories, ...state.tasks.map((task) => task.category)])];
        saveState();
        render();
        showToast(`Restored ${state.tasks.length} ${state.tasks.length === 1 ? "task" : "tasks"}.`);
      } catch (error) {
        console.error("Could not import Orbit backup:", error);
        showToast(error instanceof SyntaxError ? "That file isn’t valid JSON." : error.message || "Could not import that backup.", "error");
      }
    });
    reader.addEventListener("error", () => showToast("The selected backup could not be read.", "error"), { once: true });
    reader.readAsText(file);
  }

  function clearCompleted() {
    const removed = state.tasks.filter((task) => task.completed).length;
    if (!removed) return;
    if (!window.confirm(`Remove ${removed} completed ${removed === 1 ? "task" : "tasks"}? This cannot be undone.`)) return;
    state.tasks = state.tasks.filter((task) => !task.completed);
    saveState();
    render();
    showToast("Completed tasks cleared.");
  }

  document.addEventListener("click", (event) => {
    const viewButton = event.target.closest("[data-view]");
    if (viewButton) { event.preventDefault(); setView(viewButton.dataset.view); return; }
    const filterButton = event.target.closest("[data-filter-priority]");
    if (filterButton) { ui.priority = filterButton.dataset.filterPriority; render(); return; }
    const themeButton = event.target.closest("[data-set-theme]");
    if (themeButton) { state.theme = themeButton.dataset.setTheme; saveState(); render(); return; }
    const dateButton = event.target.closest("[data-date]");
    if (dateButton) { ui.selectedDate = dateButton.dataset.date; render(); return; }
    const categoryButton = event.target.closest("[data-category]");
    if (categoryButton) {
      ui.view = "tasks";
      ui.search = "";
      render();
      const filtered = state.tasks.filter((task) => task.category === categoryButton.dataset.category);
      mainContent.innerHTML = `${heading("CATEGORY", escapeHtml(categoryButton.dataset.category), "Tasks gathered in this category.", `<button class="button button-primary" data-action="new-task">${icon("plus")} New task</button>`)}<section class="section-panel glass-card full-panel">${taskList(filtered, "Nothing here just yet", "Add a task to this category whenever you’re ready.")}</section>`;
      document.getElementById("breadcrumbCurrent").textContent = categoryButton.dataset.category;
      return;
    }
    const actionButton = event.target.closest("[data-action]");
    if (actionButton) { handleAction(actionButton.dataset.action, actionButton); return; }
    const nav = event.target.closest("#mobileScrim");
    if (nav) { document.getElementById("sidebar").classList.remove("sidebar-open"); nav.classList.remove("scrim-visible"); }
  });

  document.addEventListener("change", (event) => {
    if (event.target.id === "sortTasks") { ui.sort = event.target.value; render(); }
    if (event.target.id === "importFile" && event.target.files?.[0]) { importData(event.target.files[0]); event.target.value = ""; }
  });

  document.getElementById("globalSearch").addEventListener("input", (event) => {
    ui.search = event.target.value;
    if (["tasks", "today", "upcoming", "completed"].includes(ui.view)) render();
    else if (ui.search) {
      ui.view = "tasks";
      ui.priority = "all";
      render();
    }
  });

  document.querySelector(".search-box").addEventListener("click", () => {
    if (window.matchMedia("(max-width: 650px)").matches) {
      document.querySelector(".search-box").classList.add("search-open");
      document.getElementById("globalSearch").focus();
    }
  });
  document.getElementById("globalSearch").addEventListener("blur", () => {
    document.querySelector(".search-box").classList.remove("search-open");
  });

  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.getElementById("taskTitle").value.trim();
    if (!title) { document.getElementById("taskTitle").focus(); return; }
    const id = document.getElementById("taskId").value;
    const existing = id ? state.tasks.find((task) => task.id === id) : null;
    const data = {
      title,
      description: document.getElementById("taskDescription").value.trim(),
      dueDate: document.getElementById("taskDueDate").value,
      priority: document.getElementById("taskPriority").value,
      category: document.getElementById("taskCategory").value || "Personal",
      tags: [...new Set(document.getElementById("taskTags").value.split(",").map((tag) => tag.trim()).filter(Boolean))].slice(0, 10)
    };
    if (existing) Object.assign(existing, data);
    else state.tasks.unshift({ id: makeId(), ...data, completed: false, pinned: false, createdAt: Date.now() });
    saveState();
    taskDialog.close();
    render();
    showToast(existing ? "Your changes are saved." : "A new task is in orbit.");
  });

  document.getElementById("categoryForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("categoryName").value.trim();
    if (!name) return;
    if (state.categories.some((category) => category.toLowerCase() === name.toLowerCase())) {
      showToast("That category already exists.", "error");
      return;
    }
    state.categories.push(name);
    saveState();
    categoryDialog.close();
    document.getElementById("categoryForm").reset();
    render();
    showToast(`${name} is ready for your tasks.`);
  });

  document.getElementById("mobileScrim").addEventListener("click", () => {
    document.getElementById("sidebar").classList.remove("sidebar-open");
    document.getElementById("mobileScrim").classList.remove("scrim-visible");
  });

  document.addEventListener("keydown", (event) => {
    const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (window.matchMedia("(max-width: 650px)").matches) document.querySelector(".search-box").classList.add("search-open");
      document.getElementById("globalSearch").focus();
    } else if (event.key.toLowerCase() === "n" && !isTyping && !taskDialog.open && !categoryDialog.open) {
      event.preventDefault();
      openTaskDialog();
    } else if (event.key === "Escape" && document.getElementById("sidebar").classList.contains("sidebar-open")) {
      document.getElementById("sidebar").classList.remove("sidebar-open");
      document.getElementById("mobileScrim").classList.remove("scrim-visible");
    }
  });

  document.querySelectorAll("[data-icon]").forEach((element) => { element.innerHTML = icon(element.dataset.icon); });
  render();
  if (state.fresh) saveState();
  if (state.loadError) window.setTimeout(() => showToast("Saved data could not be read. A fresh workspace is ready.", "error"), 2100);
  window.setTimeout(() => {
    const loader = document.getElementById("loadingScreen");
    loader.classList.add("loading-hidden");
    window.setTimeout(() => loader.remove(), 650);
  }, 2000);
})();

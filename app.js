const STORAGE_KEY = new URLSearchParams(window.location.search).get("storageKey") || "saint-daily-tracker-v2";
const DEFAULT_DAILY_HALO_TARGET = 3;
const DEFAULT_WEEKLY_HALO_TARGET = 21;
const SERVICE_CATEGORY = "Charitable Works";
const PAGE_NAMES = ["tracker", "dashboard", "profile", "community", "promote"];

const quotes = [
  "\"To be saints is not a privilege for the few, but a vocation for everyone.\" - Pope Francis",
  "\"The only difference between the saint and the sinner is that every saint has a past, and every sinner has a future.\" - Oscar Wilde",
  "\"Become Who You Are.\" - Pope John Paul II",
  "\"Go therefore and make disciples of all nations.\" - Matthew 28:19"
];

const categories = [
  {
    name: "Pray for Peace",
    tone: "blue",
    activities: [
      "Daily Prayer",
      "Novenas",
      "Attend Mass or Service",
      "Confession",
      "Fast",
      "Pray for Sick",
      "Pray for Dying",
      "Pray for Souls (Purgatory)",
      "Pray for Friends",
      "Pray for Family-Tree",
      "Pray for Poor",
      "Pray for Elderly",
      "Pray for Imprisoned",
      "Pray for Enemies",
      "Pray for In-Mourning"
    ]
  },
  {
    name: "Protect our Earth",
    tone: "green",
    activities: [
      "Recycle",
      "Compost",
      "Use Reusable Bags and Bottles",
      "Carpool or Public Transportation",
      "Bike or Walk",
      "Drive EV",
      "Plant Trees or Garden",
      "Reduce Energy Consumption",
      "Unplug Electronics",
      "Reduce Water Usage",
      "Eat Less Meat",
      "Purchase Used Items",
      "Reuse Items"
    ]
  },
  {
    name: "Act",
    tone: "blue",
    activities: [
      "Console the grieving",
      "Time with Sick",
      "Time with Dying",
      "Time with Addicted",
      "Time with Poor",
      "Time with Elderly",
      "Time with Imprisoned",
      "Support the bullied",
      "Time with the marginalized"
    ]
  },
  {
    name: "Evangelize",
    tone: "gold",
    activities: [
      "Teach",
      "Take Religious Course",
      "Invite to...",
      "Invite to Dinner",
      "Invite to Mass",
      "Invite to Event",
      "Invite to Class",
      "Sponsor (RCIA)",
      "Sponsor (Confirmation)",
      "Sponsor (Communion)"
    ]
  },
  {
    name: "Forgive",
    tone: "red",
    activities: [
      "Forgive someone",
      "Forgive yourself",
      "Forgive the past"
    ]
  },
  {
    name: "Group Events",
    tone: "green",
    activities: [
      "Create a Habitat for Humanity Chapter",
      "Join the Saint App Community"
    ]
  },
  {
    name: "Charitable Works",
    tone: "charity",
    activities: [
      "Donate Time",
      "Donate Talent",
      "Donate Money",
      "Donate Things",
      "Soup Kitchen",
      "Food Pantry",
      "Meal Delivery",
      "Clean-up Drive"
    ]
  }
];

const opportunities = [
  {
    title: "Campus Prayer Partner",
    category: "Pray for Peace",
    type: "Virtual",
    detail: "Pray for students, families, or neighbors who request support."
  },
  {
    title: "Neighborhood Cleanup",
    category: "Protect our Earth",
    type: "Local",
    detail: "Gather a small group to clean a park, sidewalk, or shared outdoor space."
  },
  {
    title: "Invite Night",
    category: "Evangelize",
    type: "Group",
    detail: "Invite someone to dinner, Mass, class, or a community event."
  },
  {
    title: "Forgiveness Reflection",
    category: "Forgive",
    type: "Virtual",
    detail: "Set aside time to forgive someone, forgive yourself, or release the past."
  },
  {
    title: "Food Pantry Shift",
    category: "Charitable Works",
    type: "Local",
    detail: "Volunteer time, talent, or needed goods with a local food pantry."
  },
  {
    title: "Visit and Encourage",
    category: "Act",
    type: "Family Friendly",
    detail: "Spend time with someone who is sick, elderly, grieving, or isolated."
  },
  {
    title: "Saint Community Circle",
    category: "Group Events",
    type: "Group",
    detail: "Create a small group that helps members earn halos together."
  }
];

const state = {
  saint: "",
  date: "",
  selected: new Set(),
  serviceHours: {},
  searchQuery: "",
  communityEventStateQuery: "",
  editingPromotionId: "",
  quoteIndex: -1,
  goalCelebration: {
    initialized: false,
    dailyReached: false,
    weeklyReached: false
  },
  notes: "",
  store: { saints: {}, customActivities: {}, promotions: [] }
};

const els = {
  navLinks: document.querySelectorAll("[data-page-link]"),
  pages: document.querySelectorAll("[data-page]"),
  board: document.querySelector("#categoryBoard"),
  saintName: document.querySelector("#saintName"),
  saintList: document.querySelector("#saintList"),
  trackDate: document.querySelector("#trackDate"),
  dayNotes: document.querySelector("#dayNotes"),
  haloSearch: document.querySelector("#haloSearch"),
  searchResultCount: document.querySelector("#searchResultCount"),
  quoteText: document.querySelector("#quoteText"),
  daySummary: document.querySelector("#daySummary"),
  saveStatus: document.querySelector("#saveStatus"),
  fundAppButton: document.querySelector("#fundAppButton"),
  todayCount: document.querySelector("#todayCount"),
  saintTotal: document.querySelector("#saintTotal"),
  dailyHaloCount: document.querySelector("#dailyHaloCount"),
  weeklyHaloCount: document.querySelector("#weeklyHaloCount"),
  dailyHaloBar: document.querySelector("#dailyHaloBar"),
  weeklyHaloBar: document.querySelector("#weeklyHaloBar"),
  dailyHaloMessage: document.querySelector("#dailyHaloMessage"),
  weeklyHaloMessage: document.querySelector("#weeklyHaloMessage"),
  inviteMessage: document.querySelector("#inviteMessage"),
  copyInvite: document.querySelector("#copyInvite"),
  dashboardSaint: document.querySelector("#dashboardSaint"),
  yearlyHaloCount: document.querySelector("#yearlyHaloCount"),
  yearlyHaloBar: document.querySelector("#yearlyHaloBar"),
  yearlyProgressTrack: document.querySelector("#yearlyProgressTrack"),
  yearlyHaloMessage: document.querySelector("#yearlyHaloMessage"),
  dashboardDailyCount: document.querySelector("#dashboardDailyCount"),
  dashboardDailyTrack: document.querySelector("#dashboardDailyTrack"),
  dashboardDailyBar: document.querySelector("#dashboardDailyBar"),
  dashboardDailyMessage: document.querySelector("#dashboardDailyMessage"),
  dashboardWeeklyCount: document.querySelector("#dashboardWeeklyCount"),
  dashboardWeeklyTrack: document.querySelector("#dashboardWeeklyTrack"),
  dashboardWeeklyBar: document.querySelector("#dashboardWeeklyBar"),
  dashboardWeeklyMessage: document.querySelector("#dashboardWeeklyMessage"),
  communityServiceTotalHours: document.querySelector("#communityServiceTotalHours"),
  communityServiceYearHours: document.querySelector("#communityServiceYearHours"),
  communityServiceMessage: document.querySelector("#communityServiceMessage"),
  exportServiceHoursCsv: document.querySelector("#exportServiceHoursCsv"),
  monthlyProgress: document.querySelector("#monthlyProgress"),
  topActivitiesList: document.querySelector("#topActivitiesList"),
  profileSaint: document.querySelector("#profileSaint"),
  profileSaintName: document.querySelector("#profileSaintName"),
  saveSaintName: document.querySelector("#saveSaintName"),
  dailyGoalInput: document.querySelector("#dailyGoalInput"),
  weeklyGoalInput: document.querySelector("#weeklyGoalInput"),
  saveGoals: document.querySelector("#saveGoals"),
  profileTypeOptions: document.querySelectorAll("#profileTypeOptions input[type='checkbox']"),
  opportunityType: document.querySelector("#opportunityType"),
  opportunityCategory: document.querySelector("#opportunityCategory"),
  profileOpportunityList: document.querySelector("#profileOpportunityList"),
  communitySaint: document.querySelector("#communitySaint"),
  communityInviteMessage: document.querySelector("#communityInviteMessage"),
  copyCommunityInvite: document.querySelector("#copyCommunityInvite"),
  communityList: document.querySelector("#communityList"),
  communityEventStateSearch: document.querySelector("#communityEventStateSearch"),
  communityEventStateResult: document.querySelector("#communityEventStateResult"),
  communityPromotionList: document.querySelector("#communityPromotionList"),
  promoteSaint: document.querySelector("#promoteSaint"),
  promotionFormTitle: document.querySelector("#promotionFormTitle"),
  promotionForm: document.querySelector("#promotionForm"),
  promotionEventName: document.querySelector("#promotionEventName"),
  promotionOrganization: document.querySelector("#promotionOrganization"),
  promotionEventType: document.querySelector("#promotionEventType"),
  promotionStartDate: document.querySelector("#promotionStartDate"),
  promotionStartTime: document.querySelector("#promotionStartTime"),
  promotionEndDate: document.querySelector("#promotionEndDate"),
  promotionEndTime: document.querySelector("#promotionEndTime"),
  promotionDuration: document.querySelector("#promotionDuration"),
  promotionAge: document.querySelector("#promotionAge"),
  promotionLocation: document.querySelector("#promotionLocation"),
  promotionCity: document.querySelector("#promotionCity"),
  promotionState: document.querySelector("#promotionState"),
  promotionPeople: document.querySelector("#promotionPeople"),
  promotionLink: document.querySelector("#promotionLink"),
  promotionNotes: document.querySelector("#promotionNotes"),
  promotionSubmitButton: document.querySelector("#promotionSubmitButton"),
  cancelPromotionEdit: document.querySelector("#cancelPromotionEdit"),
  promoteEventList: document.querySelector("#promoteEventList"),
  selectedList: document.querySelector("#selectedList"),
  historyList: document.querySelector("#historyList"),
  saveDay: document.querySelector("#saveDay"),
  clearDay: document.querySelector("#clearDay"),
  exportCsv: document.querySelector("#exportCsv"),
  categoryTemplate: document.querySelector("#categoryTemplate"),
  activityTemplate: document.querySelector("#activityTemplate")
};

function activityId(categoryName, activityName) {
  return `${categoryName}::${activityName}`;
}

function activityFromId(id) {
  const delimiterIndex = id.indexOf("::");
  return {
    category: id.slice(0, delimiterIndex),
    activity: id.slice(delimiterIndex + 2)
  };
}

function todayIso() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

function isoFromDate(date) {
  const offsetMs = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 10);
}

function dateFromIso(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function loadStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.saints) {
      state.store = saved;
      normalizeStore();
    }
  } catch {
    state.store = { saints: {}, customActivities: {}, promotions: [] };
  }
}

function saveStore() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.store));
}

function normalizeStore() {
  state.store.saints = state.store.saints || {};
  state.store.customActivities = state.store.customActivities || {};
  state.store.promotions = Array.isArray(state.store.promotions)
    ? state.store.promotions.map(normalizePromotion).filter(Boolean)
    : [];
  Object.values(state.store.saints).forEach((saint) => {
    saint.days = saint.days || {};
    Object.values(saint.days).forEach((day) => {
      day.serviceHours = normalizeServiceHoursRecord(day.serviceHours);
    });
    saint.goals = {
      daily: Number(saint.goals?.daily) || DEFAULT_DAILY_HALO_TARGET,
      weekly: Number(saint.goals?.weekly) || DEFAULT_WEEKLY_HALO_TARGET
    };
    saint.profileTypes = normalizeProfileTypes(saint.profileTypes);
  });
}

function normalizePromotion(promotion) {
  const eventName = String(promotion?.eventName || "").trim();
  if (!eventName) {
    return null;
  }

  return {
    id: promotion.id || `promotion-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    eventName,
    organizationName: String(promotion.organizationName || "").trim(),
    startDate: String(promotion.startDate || promotion.date || ""),
    startTime: String(promotion.startTime || promotion.time || ""),
    endDate: String(promotion.endDate || ""),
    endTime: String(promotion.endTime || ""),
    duration: String(promotion.duration || "").trim(),
    durationMinutes: Number(promotion.durationMinutes) || 0,
    eventType: String(promotion.eventType || "In-Person"),
    age: String(promotion.age || "All ages"),
    location: String(promotion.location || "").trim(),
    city: String(promotion.city || "").trim(),
    state: String(promotion.state || "").trim(),
    peopleNeeded: normalizePeopleNeeded(promotion.peopleNeeded),
    eventLink: normalizeEventLink(promotion.eventLink || promotion.link),
    notes: String(promotion.notes || "").trim(),
    createdBy: String(promotion.createdBy || "A Saint").trim() || "A Saint",
    createdAt: promotion.createdAt || new Date().toISOString(),
    updatedAt: promotion.updatedAt || promotion.createdAt || new Date().toISOString()
  };
}

function normalizeProfileTypes(profileTypes) {
  if (!Array.isArray(profileTypes)) {
    return [];
  }

  return profileTypes.map((type) => type === "Saint-in-Training" ? "Saint in Training" : type);
}

function normalizeSaintName(value) {
  return value.trim().replace(/\s+/g, " ");
}

function ensureSaint(name) {
  if (!state.store.saints[name]) {
    state.store.saints[name] = {
      days: {},
      goals: {
        daily: DEFAULT_DAILY_HALO_TARGET,
        weekly: DEFAULT_WEEKLY_HALO_TARGET
      },
      profileTypes: []
    };
    return;
  }

  state.store.saints[name].days = state.store.saints[name].days || {};
  state.store.saints[name].goals = {
    daily: Number(state.store.saints[name].goals?.daily) || DEFAULT_DAILY_HALO_TARGET,
    weekly: Number(state.store.saints[name].goals?.weekly) || DEFAULT_WEEKLY_HALO_TARGET
  };
  state.store.saints[name].profileTypes = Array.isArray(state.store.saints[name].profileTypes)
    ? normalizeProfileTypes(state.store.saints[name].profileTypes)
    : [];
}

function getCurrentDay() {
  if (!state.saint || !state.date) {
    return null;
  }

  ensureSaint(state.saint);
  return state.store.saints[state.saint].days[state.date] || null;
}

function setSaveStatus(text) {
  els.saveStatus.textContent = text;
}

function pluralHalo(count) {
  return `${count} ${count === 1 ? "halo" : "halos"}`;
}

function pluralHour(count) {
  const formatted = formatHours(count);
  return `${formatted} ${Number(formatted) === 1 ? "hour" : "hours"}`;
}

function formatHours(value) {
  const number = Number(value) || 0;
  return Number.isInteger(number) ? String(number) : number.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
}

function normalizePeopleNeeded(value) {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  const number = Number.parseInt(value, 10);
  return Number.isFinite(number) && number > 0 ? number : "";
}

function normalizeEventLink(value) {
  const cleanValue = String(value || "").trim();
  if (!cleanValue) {
    return "";
  }

  try {
    const url = new URL(cleanValue);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function promotionDateTime(date, time) {
  if (!date || !time) {
    return null;
  }

  const [year, month, day] = date.split("-").map(Number);
  const [hours, minutes] = time.split(":").map(Number);
  if (![year, month, day, hours, minutes].every(Number.isFinite)) {
    return null;
  }

  return new Date(year, month - 1, day, hours, minutes);
}

function getPromotionDuration() {
  const start = promotionDateTime(els.promotionStartDate.value, els.promotionStartTime.value);
  const end = promotionDateTime(els.promotionEndDate.value, els.promotionEndTime.value);

  if (!start || !end) {
    return {
      isValid: false,
      minutes: 0,
      label: ""
    };
  }

  const minutes = Math.round((end.getTime() - start.getTime()) / 60000);
  if (minutes <= 0) {
    return {
      isValid: false,
      minutes: 0,
      label: "End must be after start"
    };
  }

  return {
    isValid: true,
    minutes,
    label: formatDuration(minutes)
  };
}

function updatePromotionDuration() {
  if (!els.promotionDuration) {
    return;
  }

  const duration = getPromotionDuration();
  els.promotionDuration.value = duration.label;
}

function formatDuration(totalMinutes) {
  const minutes = Number(totalMinutes) || 0;
  if (minutes <= 0) {
    return "";
  }

  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  const remainingMinutes = minutes % 60;
  const parts = [];

  if (days > 0) {
    parts.push(`${days} ${days === 1 ? "day" : "days"}`);
  }
  if (hours > 0) {
    parts.push(`${hours} ${hours === 1 ? "hour" : "hours"}`);
  }
  if (remainingMinutes > 0) {
    parts.push(`${remainingMinutes} ${remainingMinutes === 1 ? "minute" : "minutes"}`);
  }

  return parts.join(" ");
}

function normalizeServiceHours(value) {
  const parsed = Number.parseFloat(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return 0;
  }
  return Math.round(parsed * 100) / 100;
}

function normalizeServiceHoursRecord(record = {}) {
  return Object.fromEntries(Object.entries(record || {})
    .map(([id, value]) => [id, normalizeServiceHours(value)])
    .filter(([, value]) => value > 0));
}

function getSelectedServiceHours() {
  return Object.fromEntries(Object.entries(normalizeServiceHoursRecord(state.serviceHours))
    .filter(([id]) => state.selected.has(id)));
}

function currentSaintName() {
  return normalizeSaintName(els.saintName.value);
}

function setCurrentSaintName(name) {
  const cleanName = normalizeSaintName(name);
  state.saint = cleanName;
  els.saintName.value = cleanName;
  if (document.activeElement !== els.profileSaintName) {
    els.profileSaintName.value = cleanName;
  }
}

function getSaintGoals(saint = currentSaintName()) {
  const record = saint ? state.store.saints[saint] : null;
  return {
    daily: Number(record?.goals?.daily) || DEFAULT_DAILY_HALO_TARGET,
    weekly: Number(record?.goals?.weekly) || DEFAULT_WEEKLY_HALO_TARGET
  };
}

function setProgress(track, bar, count, target) {
  const progress = target > 0 ? Math.min((count / target) * 100, 100) : 0;
  bar.style.width = `${progress}%`;
  track.classList.toggle("status-green", progress >= 60);
  track.classList.toggle("status-yellow", progress < 60);
}

function countHalosInRange(saint, start, end, excludeDate = "") {
  const saintRecord = state.store.saints[saint];
  if (!saintRecord) {
    return 0;
  }

  return Object.entries(saintRecord.days).reduce((total, [date, day]) => {
    if (date >= start && date <= end && date !== excludeDate) {
      return total + (day.activities ? day.activities.length : 0);
    }
    return total;
  }, 0);
}

function countServiceHoursInRange(saint, start = "", end = "9999-12-31", excludeDate = "") {
  const saintRecord = state.store.saints[saint];
  if (!saintRecord) {
    return 0;
  }

  return Object.entries(saintRecord.days).reduce((total, [date, day]) => {
    if (date >= start && date <= end && date !== excludeDate) {
      return total + sumServiceHours(day.serviceHours);
    }
    return total;
  }, 0);
}

function sumServiceHours(record = {}) {
  return Object.values(record || {}).reduce((total, value) => total + normalizeServiceHours(value), 0);
}

function getCategoryActivities(category) {
  const customActivities = state.store.customActivities[category.name] || [];
  return [...category.activities, ...customActivities].filter((activity, index, allActivities) => {
    return allActivities.findIndex((item) => item.toLowerCase() === activity.toLowerCase()) === index;
  });
}

function matchesSearch(value) {
  return value.toLowerCase().includes(state.searchQuery);
}

function addCustomActivity(category, value) {
  const activity = value.trim().replace(/\s+/g, " ");
  if (!activity) {
    return false;
  }

  const exists = getCategoryActivities(category).some((item) => item.toLowerCase() === activity.toLowerCase());
  if (exists) {
    setSaveStatus("Already added");
    return false;
  }

  state.store.customActivities[category.name] = [
    ...(state.store.customActivities[category.name] || []),
    activity
  ];

  state.selected.add(activityId(category.name, activity));
  saveCurrentDay();
  saveStore();
  setSaveStatus("Added");
  return true;
}

function createServiceActivityOption(category, activity, id) {
  const option = document.createElement("div");
  option.className = "activity-option service-option";

  const checkboxLabel = document.createElement("label");
  checkboxLabel.className = "service-checkbox";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.value = id;
  checkbox.checked = state.selected.has(id);
  checkbox.setAttribute("aria-label", `${category.name}: ${activity}`);

  const label = document.createElement("span");
  label.textContent = activity;

  const hoursLabel = document.createElement("label");
  hoursLabel.className = "service-hours-field";

  const hoursText = document.createElement("span");
  hoursText.textContent = "Community Service Hours";

  const hoursInput = document.createElement("input");
  hoursInput.type = "number";
  hoursInput.min = "0";
  hoursInput.step = "0.25";
  hoursInput.inputMode = "decimal";
  hoursInput.placeholder = "0";
  hoursInput.value = state.serviceHours[id] ? formatHours(state.serviceHours[id]) : "";
  hoursInput.disabled = !checkbox.checked;
  hoursInput.setAttribute("aria-label", `${activity} community service hours`);

  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      state.selected.add(id);
      hoursInput.disabled = false;
    } else {
      state.selected.delete(id);
      delete state.serviceHours[id];
      hoursInput.value = "";
      hoursInput.disabled = true;
    }
    saveCurrentDay();
    renderSummary();
  });

  hoursInput.addEventListener("input", () => {
    const hours = normalizeServiceHours(hoursInput.value);
    if (hours > 0) {
      state.serviceHours[id] = hours;
      state.selected.add(id);
      checkbox.checked = true;
      hoursInput.disabled = false;
    } else {
      delete state.serviceHours[id];
    }
    saveCurrentDay();
    renderSummary();
  });

  checkboxLabel.append(checkbox, label);
  hoursLabel.append(hoursText, hoursInput);
  option.append(checkboxLabel, hoursLabel);
  return option;
}

function renderCategories() {
  els.board.innerHTML = "";
  let matchCount = 0;

  categories.forEach((category) => {
    const categoryMatches = state.searchQuery && matchesSearch(category.name);
    const activities = getCategoryActivities(category).filter((activity) => {
      return !state.searchQuery || categoryMatches || matchesSearch(activity);
    });

    if (activities.length === 0) {
      return;
    }

    matchCount += activities.length;
    const categoryNode = els.categoryTemplate.content.firstElementChild.cloneNode(true);
    categoryNode.dataset.tone = category.tone;
    categoryNode.querySelector("h3").textContent = category.name;

    const list = categoryNode.querySelector(".activity-list");

    activities.forEach((activity) => {
      const id = activityId(category.name, activity);

      if (category.name === SERVICE_CATEGORY) {
        list.append(createServiceActivityOption(category, activity, id));
        return;
      }

      const option = els.activityTemplate.content.firstElementChild.cloneNode(true);
      const input = option.querySelector("input");
      const label = option.querySelector("span");

      input.value = id;
      input.checked = state.selected.has(id);
      input.setAttribute("aria-label", `${category.name}: ${activity}`);
      label.textContent = activity;

      input.addEventListener("change", () => {
        if (input.checked) {
          state.selected.add(id);
        } else {
          state.selected.delete(id);
        }
        saveCurrentDay();
        renderSummary();
      });

      list.append(option);
    });

    const customForm = document.createElement("form");
    customForm.className = "custom-activity-form";
    customForm.innerHTML = `
      <input type="text" aria-label="Add custom option for ${escapeHtml(category.name)}" placeholder="Custom option">
      <button type="submit">Add</button>
    `;

    customForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = customForm.querySelector("input");
      if (addCustomActivity(category, input.value)) {
        input.value = "";
        renderCategories();
        renderSummary();
      }
    });

    list.append(customForm);

    els.board.append(categoryNode);
  });

  renderSearchResultCount(matchCount);
}

function renderSearchResultCount(matchCount) {
  if (!state.searchQuery) {
    els.searchResultCount.textContent = "Showing all halo options";
    return;
  }

  if (matchCount === 0) {
    els.board.innerHTML = `<div class="search-empty-state">No existing halo options match this search.</div>`;
    els.searchResultCount.textContent = "No matches found";
    return;
  }

  els.searchResultCount.textContent = `${matchCount} existing ${matchCount === 1 ? "option" : "options"} found`;
}

function loadCurrentDay() {
  state.saint = normalizeSaintName(els.saintName.value);
  state.date = els.trackDate.value;
  state.notes = "";
  state.selected = new Set();
  state.serviceHours = {};

  const day = getCurrentDay();
  if (day) {
    state.notes = day.notes || "";
    state.selected = new Set(day.activities || []);
    state.serviceHours = normalizeServiceHoursRecord(day.serviceHours);
  }

  els.dayNotes.value = state.notes;
  renderCategories();
  renderSummary({ suppressCelebration: true });
}

function saveCurrentDay() {
  state.saint = normalizeSaintName(els.saintName.value);
  state.date = els.trackDate.value;
  state.notes = els.dayNotes.value.trim();

  if (!state.saint || !state.date) {
    setSaveStatus("Needs Saint");
    return;
  }

  ensureSaint(state.saint);

  state.store.saints[state.saint].days[state.date] = {
    activities: Array.from(state.selected).sort(),
    serviceHours: getSelectedServiceHours(),
    notes: state.notes,
    updatedAt: new Date().toISOString()
  };

  saveStore();
  renderSaintList();
  setSaveStatus("Saved");
}

function clearCurrentDay() {
  state.selected = new Set();
  state.serviceHours = {};
  els.dayNotes.value = "";
  saveCurrentDay();
  renderCategories();
  renderSummary();
}

function renderSaintList() {
  const names = Object.keys(state.store.saints).sort((a, b) => a.localeCompare(b));
  els.saintList.innerHTML = names.map((name) => `<option value="${escapeHtml(name)}"></option>`).join("");
}

function renderSummary(options = {}) {
  const selectedActivities = Array.from(state.selected).map(activityFromId);
  els.todayCount.textContent = selectedActivities.length.toString();
  els.daySummary.textContent = `${pluralHalo(selectedActivities.length)} earned`;

  if (selectedActivities.length === 0) {
    els.selectedList.innerHTML = `<li class="empty-state">No halos earned for this day.</li>`;
  } else {
    els.selectedList.innerHTML = selectedActivities
      .map(({ category, activity }) => {
        const id = activityId(category, activity);
        const hours = state.serviceHours[id] || 0;
        const serviceText = hours > 0 ? `<small>Community Service: ${pluralHour(hours)}</small>` : "";
        return `<li><span>${escapeHtml(category)}</span>${escapeHtml(activity)}${serviceText}</li>`;
      })
      .join("");
  }

  renderHaloTargets(selectedActivities.length, options);
  renderHistory();
}

function renderHaloTargets(dailyCount, options = {}) {
  const goals = getSaintGoals();
  const weeklyCount = getWeeklyHaloCount();
  const dailyRemaining = Math.max(goals.daily - dailyCount, 0);
  const weeklyRemaining = Math.max(goals.weekly - weeklyCount, 0);

  els.dailyHaloCount.textContent = `${dailyCount} / ${goals.daily}`;
  els.weeklyHaloCount.textContent = `${weeklyCount} / ${goals.weekly}`;
  setProgress(els.dailyHaloBar.parentElement, els.dailyHaloBar, dailyCount, goals.daily);
  setProgress(els.weeklyHaloBar.parentElement, els.weeklyHaloBar, weeklyCount, goals.weekly);
  els.dailyHaloMessage.textContent = dailyRemaining === 0
    ? "Daily halo target reached."
    : `${pluralHalo(dailyRemaining)} to reach today.`;
  els.weeklyHaloMessage.textContent = weeklyRemaining === 0
    ? "Weekly halo target reached."
    : `${pluralHalo(weeklyRemaining)} to reach this week.`;
  handleGoalCelebration(dailyCount, weeklyCount, goals, Boolean(options.suppressCelebration));
  renderInviteMessage(weeklyCount);
  renderDashboard();
  renderProfile();
  renderCommunity();
}

function handleGoalCelebration(dailyCount, weeklyCount, goals, suppressCelebration) {
  const dailyReached = dailyCount >= goals.daily;
  const weeklyReached = weeklyCount >= goals.weekly;
  const wasInitialized = state.goalCelebration.initialized;
  const reachedDailyNow = dailyReached && !state.goalCelebration.dailyReached;
  const reachedWeeklyNow = weeklyReached && !state.goalCelebration.weeklyReached;

  if (!suppressCelebration && wasInitialized && (reachedDailyNow || reachedWeeklyNow)) {
    const message = reachedDailyNow && reachedWeeklyNow
      ? "Daily and weekly halo goals reached"
      : reachedWeeklyNow
        ? "Weekly halo goal reached"
        : "Daily halo goal reached";
    showHaloCelebration(message);
  }

  state.goalCelebration = {
    initialized: true,
    dailyReached,
    weeklyReached
  };
}

function showHaloCelebration(message) {
  document.querySelector(".halo-celebration")?.remove();

  const celebration = document.createElement("div");
  celebration.className = "halo-celebration";
  celebration.setAttribute("role", "status");
  celebration.setAttribute("aria-live", "polite");

  const messageNode = document.createElement("div");
  messageNode.className = "halo-celebration-message";
  messageNode.textContent = message;
  celebration.append(messageNode);

  for (let index = 0; index < 28; index += 1) {
    const halo = document.createElement("span");
    halo.className = "halo-particle";
    halo.style.setProperty("--x", `${Math.round((Math.random() - 0.5) * 720)}px`);
    halo.style.setProperty("--y", `${Math.round((Math.random() - 0.6) * 420)}px`);
    halo.style.setProperty("--delay", `${Math.random() * 180}ms`);
    halo.style.setProperty("--scale", `${0.7 + Math.random() * 0.85}`);
    halo.style.setProperty("--rotate", `${Math.round((Math.random() - 0.5) * 80)}deg`);
    celebration.append(halo);
  }

  document.body.append(celebration);
  window.setTimeout(() => celebration.remove(), 1800);
}

function getWeeklyHaloCount() {
  const saint = currentSaintName();
  if (!state.date) {
    return state.selected.size;
  }

  const { start, end } = getWeekRange(state.date);
  return countHalosInRange(saint, start, end, state.date) + state.selected.size;
}

function getWeekRange(dateValue) {
  const date = dateFromIso(dateValue);
  const startDate = new Date(date);
  startDate.setDate(date.getDate() - date.getDay());

  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 6);

  return {
    start: isoFromDate(startDate),
    end: isoFromDate(endDate)
  };
}

function renderInviteMessage(weeklyCount) {
  const saint = currentSaintName() || "A Saint";
  const message = `${saint} has earned ${pluralHalo(weeklyCount)} this week. Join The Saint App and earn halos too.`;
  els.inviteMessage.value = message;
  els.communityInviteMessage.value = message;
}

function renderDashboard() {
  const saint = currentSaintName();
  const goals = getSaintGoals(saint);
  const dashboardName = saint || "No Saint selected";
  const selectedDate = state.date || todayIso();
  const year = dateFromIso(selectedDate).getFullYear();
  const yearStart = `${year}-01-01`;
  const yearEnd = `${year}-12-31`;
  const yearlyCount = countHalosInRange(saint, yearStart, yearEnd, state.date) + state.selected.size;
  const yearlyGoal = goals.weekly * 52;
  const dailyCount = state.selected.size;
  const weeklyCount = getWeeklyHaloCount();
  const yearlyServiceHours = countServiceHoursInRange(saint, yearStart, yearEnd, state.date) + sumServiceHours(state.serviceHours);
  const allTimeServiceHours = countServiceHoursInRange(saint, "", "9999-12-31", state.date) + sumServiceHours(state.serviceHours);
  const yearlyRemaining = Math.max(yearlyGoal - yearlyCount, 0);
  const dailyRemaining = Math.max(goals.daily - dailyCount, 0);
  const weeklyRemaining = Math.max(goals.weekly - weeklyCount, 0);

  els.dashboardSaint.textContent = dashboardName;
  els.yearlyHaloCount.textContent = `${yearlyCount} / ${yearlyGoal}`;
  els.dashboardDailyCount.textContent = `${dailyCount} / ${goals.daily}`;
  els.dashboardWeeklyCount.textContent = `${weeklyCount} / ${goals.weekly}`;
  els.communityServiceTotalHours.textContent = formatHours(allTimeServiceHours);
  els.communityServiceYearHours.textContent = formatHours(yearlyServiceHours);
  setProgress(els.yearlyProgressTrack, els.yearlyHaloBar, yearlyCount, yearlyGoal);
  setProgress(els.dashboardDailyTrack, els.dashboardDailyBar, dailyCount, goals.daily);
  setProgress(els.dashboardWeeklyTrack, els.dashboardWeeklyBar, weeklyCount, goals.weekly);

  els.yearlyHaloMessage.textContent = yearlyRemaining === 0
    ? `${year} halo goal reached.`
    : `${pluralHalo(yearlyRemaining)} remaining for ${year}.`;
  els.dashboardDailyMessage.textContent = dailyRemaining === 0
    ? "Daily halo target reached."
    : `${pluralHalo(dailyRemaining)} to reach today.`;
  els.dashboardWeeklyMessage.textContent = weeklyRemaining === 0
    ? "Weekly halo target reached."
    : `${pluralHalo(weeklyRemaining)} to reach this week.`;
  els.communityServiceMessage.textContent = `${pluralHour(allTimeServiceHours)} logged all time.`;

  renderMonthlyProgress(saint, year, goals);
  renderTopActivities(saint);
}

function renderMonthlyProgress(saint, year, goals) {
  const monthlyTarget = Math.max(Math.round((goals.weekly * 52) / 12), 1);
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  els.monthlyProgress.innerHTML = monthNames.map((monthName, index) => {
    const monthNumber = String(index + 1).padStart(2, "0");
    const start = `${year}-${monthNumber}-01`;
    const endDate = new Date(year, index + 1, 0);
    const end = isoFromDate(endDate);
    const count = countHalosInRange(saint, start, end, state.date) + (state.date >= start && state.date <= end ? state.selected.size : 0);
    const progress = Math.min((count / monthlyTarget) * 100, 100);
    const statusClass = progress >= 60 ? "status-green" : "";

    return `
      <div class="month-row">
        <strong>${monthName}</strong>
        <span>${count} / ${monthlyTarget} halos</span>
        <div class="mini-track ${statusClass}" aria-hidden="true"><span style="width: ${progress}%"></span></div>
      </div>
    `;
  }).join("");
}

function renderTopActivities(saint) {
  const totals = new Map();
  const saintRecord = state.store.saints[saint];

  if (saintRecord) {
    Object.entries(saintRecord.days).forEach(([date, day]) => {
      if (date === state.date) {
        return;
      }

      (day.activities || []).forEach((id) => {
        const current = totals.get(id) || { id, count: 0 };
        current.count += 1;
        totals.set(id, current);
      });
    });
  }

  state.selected.forEach((id) => {
    const current = totals.get(id) || { id, count: 0 };
    current.count += 1;
    totals.set(id, current);
  });

  const topActivities = Array.from(totals.values())
    .sort((a, b) => b.count - a.count || activityFromId(a.id).activity.localeCompare(activityFromId(b.id).activity))
    .slice(0, 3);

  if (topActivities.length === 0) {
    els.topActivitiesList.innerHTML = `<p class="empty-state">Earn halos to reveal your top activities.</p>`;
    return;
  }

  els.topActivitiesList.innerHTML = topActivities.map((item, index) => {
    const { category, activity } = activityFromId(item.id);
    return `
      <article class="top-activity-card">
        <div class="rank-badge">${index + 1}</div>
        <div>
          <strong>${escapeHtml(activity)}</strong>
          <span>${escapeHtml(category)}</span>
        </div>
        <b>${pluralHalo(item.count)}</b>
      </article>
    `;
  }).join("");
}

function renderProfile() {
  const saint = currentSaintName();
  const goals = getSaintGoals(saint);
  const selectedProfileTypes = new Set(state.store.saints[saint]?.profileTypes || []);

  els.profileSaint.textContent = saint || "No Saint selected";
  if (document.activeElement !== els.profileSaintName) {
    els.profileSaintName.value = saint;
  }
  if (document.activeElement !== els.dailyGoalInput) {
    els.dailyGoalInput.value = goals.daily;
  }
  if (document.activeElement !== els.weeklyGoalInput) {
    els.weeklyGoalInput.value = goals.weekly;
  }
  els.profileTypeOptions.forEach((option) => {
    option.checked = selectedProfileTypes.has(option.value);
  });

  renderOpportunities();
}

function renderOpportunities() {
  const type = els.opportunityType.value;
  const category = els.opportunityCategory.value;
  const matches = opportunities.filter((opportunity) => {
    return (type === "All" || opportunity.type === type) &&
      (category === "All" || opportunity.category === category);
  });

  if (matches.length === 0) {
    els.profileOpportunityList.innerHTML = `<p class="empty-state">No opportunities match these filters.</p>`;
    return;
  }

  els.profileOpportunityList.innerHTML = matches.map((opportunity) => `
    <div class="opportunity-card">
      <strong>${escapeHtml(opportunity.title)}</strong>
      <span>${escapeHtml(opportunity.category)} - ${escapeHtml(opportunity.type)}</span>
      <p>${escapeHtml(opportunity.detail)}</p>
    </div>
  `).join("");
}

function renderCommunity() {
  const saint = currentSaintName();
  els.communitySaint.textContent = saint || "No Saint selected";

  const saints = Object.entries(state.store.saints)
    .map(([name, record]) => ({
      name,
      halos: Object.values(record.days || {}).reduce((total, day) => total + (day.activities ? day.activities.length : 0), 0)
    }))
    .sort((a, b) => b.halos - a.halos || a.name.localeCompare(b.name));

  if (saints.length === 0) {
    els.communityList.innerHTML = `<p class="empty-state">No Saints have earned halos yet.</p>`;
  } else {
    els.communityList.innerHTML = saints.map((member, index) => `
      <div class="community-member">
        <strong>${index + 1}. ${escapeHtml(member.name)}</strong>
        <span>${pluralHalo(member.halos)} earned</span>
      </div>
    `).join("");
  }

  if (document.activeElement !== els.communityEventStateSearch) {
    els.communityEventStateSearch.value = state.communityEventStateQuery;
  }
  renderPromotionList(els.communityPromotionList, {
    stateQuery: state.communityEventStateQuery,
    resultNode: els.communityEventStateResult
  });
}

function renderPromote() {
  const saint = currentSaintName();
  els.promoteSaint.textContent = saint || "No Saint selected";
  renderPromotionList(els.promoteEventList);
}

function getSortedPromotions() {
  const promotions = [...state.store.promotions].sort((first, second) => {
    return `${first.startDate} ${first.startTime}`.localeCompare(`${second.startDate} ${second.startTime}`) ||
      first.eventName.localeCompare(second.eventName);
  });

  return promotions;
}

function canDeletePromotion(promotion) {
  const saint = currentSaintName();
  return Boolean(saint && promotion.createdBy === saint);
}

function promotionActionButtons(promotion) {
  if (!canDeletePromotion(promotion)) {
    return "";
  }

  return `
    <div class="promotion-actions">
      <button class="promotion-edit" type="button" data-edit-promotion="${escapeHtml(promotion.id)}">Edit Event</button>
      <button class="promotion-delete" type="button" data-delete-promotion="${escapeHtml(promotion.id)}">Delete Event</button>
    </div>
  `;
}

function renderPromotionList(container, options = {}) {
  const stateQuery = (options.stateQuery || "").trim().toLowerCase();
  const allPromotions = getSortedPromotions();
  const promotions = stateQuery
    ? allPromotions.filter((promotion) => promotion.state.toLowerCase().includes(stateQuery))
    : allPromotions;

  if (options.resultNode) {
    if (!stateQuery) {
      options.resultNode.textContent = allPromotions.length === 0
        ? "No posted events yet"
        : `Showing ${allPromotions.length} posted ${allPromotions.length === 1 ? "event" : "events"}`;
    } else {
      options.resultNode.textContent = promotions.length === 0
        ? "No posted events match that state"
        : `${promotions.length} posted ${promotions.length === 1 ? "event" : "events"} found`;
    }
  }

  if (allPromotions.length === 0) {
    container.innerHTML = `<p class="empty-state">No events or opportunities have been posted yet.</p>`;
    return;
  }

  if (promotions.length === 0) {
    container.innerHTML = `<p class="empty-state">No posted events match that state.</p>`;
    return;
  }

  container.innerHTML = promotions.map((promotion) => `
    <article class="promotion-card">
      <strong>${escapeHtml(promotion.eventName)}</strong>
      ${promotion.organizationName ? `<div class="promotion-detail">Organization: ${escapeHtml(promotion.organizationName)}</div>` : ""}
      <div class="promotion-meta">
        <span><b>Start Date:</b> ${escapeHtml(formatDate(promotion.startDate))}</span>
        <span><b>Start Time:</b> ${escapeHtml(formatTime(promotion.startTime))}</span>
        <span><b>End Date:</b> ${escapeHtml(formatDate(promotion.endDate))}</span>
        <span><b>End Time:</b> ${escapeHtml(formatTime(promotion.endTime))}</span>
        <span><b>Duration:</b> ${escapeHtml(promotion.duration || formatDuration(promotion.durationMinutes))}</span>
        <span><b>Event Type:</b> ${escapeHtml(promotion.eventType)}</span>
        <span><b>Age:</b> ${escapeHtml(promotion.age)}</span>
        <span><b>Location:</b> ${escapeHtml(promotion.location)}</span>
        <span><b>City:</b> ${escapeHtml(promotion.city || "Not specified")}</span>
        <span><b>State:</b> ${escapeHtml(promotion.state || "Not specified")}</span>
        <span><b>Needed:</b> ${promotion.peopleNeeded ? `${escapeHtml(promotion.peopleNeeded)} Saints` : "Not specified"}</span>
      </div>
      <div class="promotion-detail">Posted by ${escapeHtml(promotion.createdBy)}</div>
      ${promotion.eventLink ? `<a class="promotion-link" href="${escapeHtml(promotion.eventLink)}" target="_blank" rel="noopener">Link to Event</a>` : ""}
      ${promotion.notes ? `<p>${escapeHtml(promotion.notes)}</p>` : ""}
      ${promotionActionButtons(promotion)}
    </article>
  `).join("");

  container.querySelectorAll("[data-edit-promotion]").forEach((button) => {
    button.addEventListener("click", () => startPromotionEdit(button.dataset.editPromotion));
  });

  container.querySelectorAll("[data-delete-promotion]").forEach((button) => {
    button.addEventListener("click", () => deletePromotion(button.dataset.deletePromotion));
  });
}

function renderPromotionFormMode() {
  const isEditing = Boolean(state.editingPromotionId);
  els.promotionFormTitle.textContent = isEditing ? "Update Event or Opportunity" : "Create Event or Opportunity";
  els.promotionSubmitButton.textContent = isEditing ? "Update Event" : "Create Event";
  els.cancelPromotionEdit.hidden = !isEditing;
}

function fillPromotionForm(promotion) {
  els.promotionEventName.value = promotion.eventName || "";
  els.promotionOrganization.value = promotion.organizationName || "";
  els.promotionEventType.value = promotion.eventType || "In-Person";
  els.promotionStartDate.value = promotion.startDate || todayIso();
  els.promotionStartTime.value = promotion.startTime || "";
  els.promotionEndDate.value = promotion.endDate || promotion.startDate || todayIso();
  els.promotionEndTime.value = promotion.endTime || "";
  els.promotionAge.value = promotion.age || "All ages";
  els.promotionLocation.value = promotion.location || "";
  els.promotionCity.value = promotion.city || "";
  els.promotionState.value = promotion.state || "";
  els.promotionPeople.value = promotion.peopleNeeded || "";
  els.promotionLink.value = promotion.eventLink || "";
  els.promotionNotes.value = promotion.notes || "";
  updatePromotionDuration();
}

function resetPromotionForm() {
  state.editingPromotionId = "";
  els.promotionForm.reset();
  els.promotionEventType.value = "In-Person";
  els.promotionAge.value = "All ages";
  els.promotionStartDate.value = todayIso();
  els.promotionEndDate.value = todayIso();
  updatePromotionDuration();
  renderPromotionFormMode();
}

function startPromotionEdit(id) {
  const promotion = state.store.promotions.find((item) => item.id === id);
  if (!promotion) {
    setSaveStatus("Event not found");
    return;
  }

  if (!canDeletePromotion(promotion)) {
    setSaveStatus("Only creator can update");
    return;
  }

  state.editingPromotionId = id;
  showPage("promote");
  fillPromotionForm(promotion);
  renderPromotionFormMode();
  els.promotionForm.scrollIntoView({ behavior: "smooth", block: "start" });
  els.promotionEventName.focus();
  setSaveStatus("Editing event");
}

function deletePromotion(id) {
  const promotion = state.store.promotions.find((item) => item.id === id);
  if (!promotion) {
    setSaveStatus("Event not found");
    renderCommunity();
    renderPromote();
    return;
  }

  if (!canDeletePromotion(promotion)) {
    setSaveStatus("Only creator can delete");
    renderCommunity();
    renderPromote();
    return;
  }

  state.store.promotions = state.store.promotions.filter((item) => item.id !== id);
  if (state.editingPromotionId === id) {
    resetPromotionForm();
  }
  saveStore();
  renderCommunity();
  renderPromote();
  setSaveStatus("Event deleted");
}

function renderHistory() {
  const saint = normalizeSaintName(els.saintName.value);
  const saintRecord = state.store.saints[saint];

  if (!saintRecord) {
    els.saintTotal.textContent = "0";
    els.historyList.innerHTML = `<p class="empty-state">No saved days for this Saint yet.</p>`;
    return;
  }

  const days = Object.entries(saintRecord.days)
    .sort(([dateA], [dateB]) => dateB.localeCompare(dateA));

  const total = days.reduce((sum, [, day]) => sum + (day.activities ? day.activities.length : 0), 0);
  els.saintTotal.textContent = total.toString();

  if (days.length === 0) {
    els.historyList.innerHTML = `<p class="empty-state">No saved days for this Saint yet.</p>`;
    return;
  }

  els.historyList.innerHTML = days.slice(0, 14).map(([date, day]) => {
    const count = day.activities ? day.activities.length : 0;
    const serviceHours = sumServiceHours(day.serviceHours);
    const serviceText = serviceHours > 0 ? `<div class="history-note">${pluralHour(serviceHours)} community service</div>` : "";
    const note = day.notes ? `<div class="history-note">${escapeHtml(day.notes)}</div>` : "";
    return `
      <button class="history-item" type="button" data-date="${escapeHtml(date)}">
        <div class="history-date">
          <span>${formatDate(date)}</span>
          <span>${pluralHalo(count)}</span>
        </div>
        ${serviceText}
        ${note}
      </button>
    `;
  }).join("");

  els.historyList.querySelectorAll("[data-date]").forEach((button) => {
    button.addEventListener("click", () => {
      els.trackDate.value = button.dataset.date;
      loadCurrentDay();
    });
  });
}

function exportCsv() {
  const rows = [["Saint", "Date", "Category", "Halo", "Community Service Hours", "Notes"]];

  Object.entries(state.store.saints).forEach(([saint, saintRecord]) => {
    Object.entries(saintRecord.days).forEach(([date, day]) => {
      const activities = day.activities || [];
      if (activities.length === 0) {
        rows.push([saint, date, "", "", "", day.notes || ""]);
        return;
      }

      activities.forEach((id) => {
        const { category, activity } = activityFromId(id);
        rows.push([saint, date, category, activity, day.serviceHours?.[id] || "", day.notes || ""]);
      });
    });
  });

  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "saint-daily-tracker.csv";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  setSaveStatus("Exported");
}

function exportServiceHoursCsv() {
  const rows = [["Saint", "Date", "Category", "Activity", "Community Service Hours", "Saint Total Community Service Hours"]];
  let hasServiceHours = false;

  Object.entries(state.store.saints).forEach(([saint, saintRecord]) => {
    const saintTotal = countServiceHoursInRange(saint);

    Object.entries(saintRecord.days || {})
      .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
      .forEach(([date, day]) => {
        Object.entries(normalizeServiceHoursRecord(day.serviceHours)).forEach(([id, hours]) => {
          const { category, activity } = activityFromId(id);
          hasServiceHours = true;
          rows.push([saint, date, category, activity, formatHours(hours), formatHours(saintTotal)]);
        });
      });

    if (saintTotal > 0) {
      rows.push([saint, "TOTAL", "", "", formatHours(saintTotal), formatHours(saintTotal)]);
    }
  });

  if (!hasServiceHours) {
    rows.push(["No service hours logged", "", "", "", "0", "0"]);
  }

  downloadCsv("community-service-hours.csv", rows);
  setSaveStatus("Service exported");
}

function downloadCsv(filename, rows) {
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function csvCell(value) {
  const safe = String(value ?? "");
  return `"${safe.replace(/"/g, '""')}"`;
}

async function copyInviteMessage() {
  await copyTextFromField(els.inviteMessage);
}

async function copyCommunityInviteMessage() {
  await copyTextFromField(els.communityInviteMessage);
}

async function copyTextFromField(field) {
  const message = field.value;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(message);
    } else {
      field.select();
      document.execCommand("copy");
      field.blur();
    }
    setSaveStatus("Invite copied");
  } catch {
    field.focus();
    field.select();
    setSaveStatus("Invite ready");
  }
}

function syncWeeklyGoalFromDaily() {
  const daily = Math.max(Number.parseInt(els.dailyGoalInput.value, 10) || DEFAULT_DAILY_HALO_TARGET, 1);
  els.weeklyGoalInput.value = daily * 7;
}

function saveGoalSettings() {
  const saint = currentSaintName();
  if (!saint) {
    setSaveStatus("Needs Saint");
    return;
  }

  ensureSaint(saint);
  const daily = Math.max(Number.parseInt(els.dailyGoalInput.value, 10) || DEFAULT_DAILY_HALO_TARGET, 1);
  const weekly = Math.max(Number.parseInt(els.weeklyGoalInput.value, 10) || DEFAULT_WEEKLY_HALO_TARGET, 1);
  state.store.saints[saint].goals = { daily, weekly };
  saveStore();
  setSaveStatus("Goals saved");
  renderSummary({ suppressCelebration: true });
}

function saveSaintName() {
  const saint = normalizeSaintName(els.profileSaintName.value);
  if (!saint) {
    setSaveStatus("Needs Saint");
    return;
  }

  ensureSaint(saint);
  setCurrentSaintName(saint);
  saveStore();
  renderSaintList();
  loadCurrentDay();
  setSaveStatus("Saint saved");
}

function saveProfileTypes() {
  const saint = currentSaintName();
  if (!saint) {
    setSaveStatus("Needs Saint");
    renderProfile();
    return;
  }

  ensureSaint(saint);
  state.store.saints[saint].profileTypes = Array.from(els.profileTypeOptions)
    .filter((option) => option.checked)
    .map((option) => option.value);
  saveStore();
  setSaveStatus("Profile saved");
  renderCommunity();
}

function savePromotion(event) {
  event.preventDefault();

  const eventName = els.promotionEventName.value.trim().replace(/\s+/g, " ");
  const organizationName = els.promotionOrganization.value.trim().replace(/\s+/g, " ");
  const startDate = els.promotionStartDate.value;
  const startTime = els.promotionStartTime.value;
  const endDate = els.promotionEndDate.value;
  const endTime = els.promotionEndTime.value;
  const duration = getPromotionDuration();
  const city = els.promotionCity.value.trim().replace(/\s+/g, " ");
  const promotionState = els.promotionState.value.trim().replace(/\s+/g, " ");
  const location = els.promotionLocation.value.trim().replace(/\s+/g, " ");
  const peopleNeeded = normalizePeopleNeeded(els.promotionPeople.value);
  const eventLink = normalizeEventLink(els.promotionLink.value);

  if (!eventName || !startDate || !startTime || !endDate || !endTime || !location || !city || !promotionState) {
    setSaveStatus("Needs details");
    return;
  }

  if (els.promotionLink.value.trim() && !eventLink) {
    setSaveStatus("Check link");
    return;
  }

  if (!duration.isValid) {
    updatePromotionDuration();
    setSaveStatus("Check duration");
    return;
  }

  const existingPromotion = state.editingPromotionId
    ? state.store.promotions.find((item) => item.id === state.editingPromotionId)
    : null;

  if (state.editingPromotionId && !existingPromotion) {
    setSaveStatus("Event not found");
    resetPromotionForm();
    return;
  }

  if (existingPromotion && !canDeletePromotion(existingPromotion)) {
    setSaveStatus("Only creator can update");
    resetPromotionForm();
    return;
  }

  const promotion = normalizePromotion({
    id: existingPromotion?.id || (globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `promotion-${Date.now()}`),
    eventName,
    organizationName,
    startDate,
    startTime,
    endDate,
    endTime,
    duration: duration.label,
    durationMinutes: duration.minutes,
    eventType: els.promotionEventType.value,
    age: els.promotionAge.value,
    location,
    city,
    state: promotionState,
    peopleNeeded,
    eventLink,
    notes: els.promotionNotes.value.trim(),
    createdBy: existingPromotion?.createdBy || currentSaintName() || "A Saint",
    createdAt: existingPromotion?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });

  if (existingPromotion) {
    state.store.promotions = state.store.promotions.map((item) => item.id === promotion.id ? promotion : item);
  } else {
    state.store.promotions.unshift(promotion);
  }

  saveStore();
  resetPromotionForm();
  renderCommunity();
  renderPromote();
  setSaveStatus(existingPromotion ? "Event updated" : "Promotion posted");
}

function showPage(pageName) {
  rotateQuote();

  els.pages.forEach((page) => {
    const isActive = page.dataset.page === pageName;
    page.hidden = !isActive;
    page.classList.toggle("is-active", isActive);
  });

  els.navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.pageLink === pageName);
  });

  if (window.location.hash !== `#${pageName}`) {
    window.history.replaceState(null, "", `#${pageName}`);
  }

  renderDashboard();
  renderProfile();
  renderCommunity();
  renderPromote();
}

function rotateQuote() {
  state.quoteIndex = (state.quoteIndex + 1) % quotes.length;
  els.quoteText.textContent = quotes[state.quoteIndex];
}

function populateOpportunityCategories() {
  const options = [
    `<option value="All">All Categories</option>`,
    ...categories.map((category) => `<option value="${escapeHtml(category.name)}">${escapeHtml(category.name)}</option>`)
  ];
  els.opportunityCategory.innerHTML = options.join("");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatDate(value) {
  if (!value) {
    return "Date not set";
  }

  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) {
    return value;
  }

  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function formatTime(value) {
  if (!value) {
    return "Time not set";
  }

  const [hours, minutes] = value.split(":").map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
    return value;
  }

  return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit"
  });
}

function init() {
  loadStore();
  normalizeStore();
  populateOpportunityCategories();
  renderSaintList();
  els.trackDate.value = todayIso();
  resetPromotionForm();

  const saints = Object.keys(state.store.saints).sort((a, b) => a.localeCompare(b));
  setCurrentSaintName(saints[0] || "");

  renderCategories();
  loadCurrentDay();
  showPage(PAGE_NAMES.includes(window.location.hash.slice(1))
    ? window.location.hash.slice(1)
    : "tracker");

  els.navLinks.forEach((link) => {
    link.addEventListener("click", () => showPage(link.dataset.pageLink));
  });
  window.addEventListener("hashchange", () => {
    const pageName = window.location.hash.slice(1);
    if (PAGE_NAMES.includes(pageName)) {
      showPage(pageName);
    }
  });
  els.saveSaintName.addEventListener("click", saveSaintName);
  els.profileSaintName.addEventListener("change", saveSaintName);
  els.trackDate.addEventListener("change", loadCurrentDay);
  els.haloSearch.addEventListener("input", () => {
    state.searchQuery = els.haloSearch.value.trim().toLowerCase();
    renderCategories();
  });
  els.dayNotes.addEventListener("input", () => {
    saveCurrentDay();
    renderSummary();
  });
  els.saveDay.addEventListener("click", () => {
    saveCurrentDay();
    renderSummary();
  });
  els.clearDay.addEventListener("click", clearCurrentDay);
  els.exportCsv.addEventListener("click", exportCsv);
  els.exportServiceHoursCsv.addEventListener("click", exportServiceHoursCsv);
  els.copyInvite.addEventListener("click", copyInviteMessage);
  els.copyCommunityInvite.addEventListener("click", copyCommunityInviteMessage);
  els.fundAppButton.addEventListener("click", () => {
    setSaveStatus("Funding options coming soon");
  });
  els.saveGoals.addEventListener("click", saveGoalSettings);
  els.dailyGoalInput.addEventListener("input", syncWeeklyGoalFromDaily);
  els.dailyGoalInput.addEventListener("change", () => {
    syncWeeklyGoalFromDaily();
    saveGoalSettings();
  });
  els.weeklyGoalInput.addEventListener("change", saveGoalSettings);
  els.profileTypeOptions.forEach((option) => {
    option.addEventListener("change", saveProfileTypes);
  });
  els.opportunityType.addEventListener("change", renderOpportunities);
  els.opportunityCategory.addEventListener("change", renderOpportunities);
  els.communityEventStateSearch.addEventListener("input", () => {
    state.communityEventStateQuery = els.communityEventStateSearch.value.trim().toLowerCase();
    renderCommunity();
  });
  [
    els.promotionStartDate,
    els.promotionStartTime,
    els.promotionEndDate,
    els.promotionEndTime
  ].forEach((field) => {
    const refreshDuration = () => {
      if (field === els.promotionStartDate && (!els.promotionEndDate.value || els.promotionEndDate.value < els.promotionStartDate.value)) {
        els.promotionEndDate.value = els.promotionStartDate.value;
      }
      updatePromotionDuration();
    };
    field.addEventListener("input", refreshDuration);
    field.addEventListener("change", refreshDuration);
  });
  els.promotionForm.addEventListener("submit", savePromotion);
  els.cancelPromotionEdit.addEventListener("click", () => {
    resetPromotionForm();
    setSaveStatus("Edit canceled");
  });
}

init();

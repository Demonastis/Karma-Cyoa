
const $ = s => document.querySelector(s);
const clone = o => JSON.parse(JSON.stringify(o));
const DEFAULT = clone(window.KARMA_DATA);
let data = loadData(), selected = new Set(), points = Number(localStorage.getItem("karma-points") ?? 0);
let stats = loadStats(), attributePointsBought = Number(localStorage.getItem("karma-attribute-points-bought") ?? 0);
let attributePointsSold = Number(localStorage.getItem("karma-attribute-points-sold") ?? 0);
let appearanceEthnicity = localStorage.getItem("karma-appearance-ethnicity") || "";
let customCompanions = JSON.parse(localStorage.getItem("karma-custom-companions") || "[]");

let purchaseModes = {};
let permanentChoices = new Set();
let currentLifePermanentChoices = new Set();
let previousLifeChoices = new Set();
let cursedChoices = new Set();
let removedCurses = new Set();
let previousLifeBuild = null;
let activeLife = "next"; // "next" | "previous"
let nextLifeSnapshot = null;

let summaryView = "next-life";
const openGroups = new Set(), openSections = new Set();
let statsOpen = false;
// --- SETTINGS CONFIGURATION ---
const DEFAULT_SETTINGS = {
    showPatrons: true,
    statAllocationMode: "weighted", // "weighted" | "standard-30" | "risky-random"
    allowNegativeKarma: false,
    autoExpandSections: false,
    skipResetConfirm: false
};

function loadSettings() {
    try {
        return { ...DEFAULT_SETTINGS, ...(JSON.parse(localStorage.getItem("karma-settings")) || {}) };
    } catch {
        return { ...DEFAULT_SETTINGS };
    }
}

let settings = loadSettings();

function saveSettings() {
    localStorage.setItem("karma-settings", JSON.stringify(settings));
}

function injectSettingsUI() {
    if ($("#settings-modal")) return;

    // 1. Add Settings button next to Reset choices / Karma Ledger
    const resetBtn = $("#reset");
    if (resetBtn && resetBtn.parentElement) {
        const settingsBtn = document.createElement("button");
        settingsBtn.id = "open-settings";
        settingsBtn.type = "button";
        settingsBtn.className = "burger-menu";
        settingsBtn.setAttribute("aria-label", "Open settings");
        settingsBtn.setAttribute("aria-controls", "settings-modal");
        settingsBtn.setAttribute("aria-expanded", "false");
        settingsBtn.title = "Settings";
        settingsBtn.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>';
        resetBtn.parentElement.insertBefore(settingsBtn, resetBtn);
    }

    // 2. Inject Settings Modal into the page
    const modal = document.createElement("div");
    modal.id = "settings-modal";
    modal.className = "modal"; // Reuses your existing modal styling
    modal.innerHTML = `
      <div class="modal-card settings-drawer-card" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
          <h2 id="settings-title" style="margin:0;">Builder Settings</h2>
          <button type="button" id="close-settings">Close</button>
        </div>

        <section class="summary-section" style="margin-bottom:1rem;">
          <h3>World &amp; Patrons</h3>
          <label style="display:flex; align-items:flex-start; gap:0.5rem; cursor:pointer;">
            <input type="checkbox" id="setting-show-patrons" ${settings.showPatrons ? "checked" : ""}>
            <span>
              <strong>Show Patron Section</strong><br>
              <span class="muted">Disabling hides Patrons, Loans, and Missions and clears active patron selections.</span>
            </span>
          </label>
        </section>

        <section class="summary-section" style="margin-bottom:1rem;">
          <h3>Attribute Generation (On Reset / New Life)</h3>
          <label style="display:block; margin-bottom:0.5rem;">
            <select id="setting-stat-mode" style="width:100%; padding:0.4rem;">
              <option value="weighted" ${settings.statAllocationMode === "weighted" ? "selected" : ""}>(Always High Distribution RNG)</option>
              <option value="standard-30" ${settings.statAllocationMode === "standard-30" ? "selected" : ""}>(Unallocated 30 attribute points)</option>
              <option value="risky-random" ${settings.statAllocationMode === "risky-random" ? "selected" : ""}>(High or Low Distribution RNG    )</option>
            </select>
          </label>
          <button type="button" id="reroll-stats-now">Re-roll / Apply Stat Mode Now</button>
        </section>

        <section class="summary-section" style="margin-bottom:1rem;">
          <h3>Quality of Life</h3>
          <label style="display:flex; align-items:flex-start; gap:0.5rem; margin-bottom:0.65rem; cursor:pointer;">
            <input type="checkbox" id="setting-negative-karma" ${settings.allowNegativeKarma ? "checked" : ""}>
            <span>
              <strong>Allow Negative Karma (Debt)</strong><br>
              <span class="muted">Allows buying attribute points or removing curses even if karma drops below 0.</span>
            </span>
          </label>
          <label style="display:flex; align-items:flex-start; gap:0.5rem; margin-bottom:0.65rem; cursor:pointer;">
            <input type="checkbox" id="setting-auto-expand" ${settings.autoExpandSections ? "checked" : ""}>
            <span>
              <strong>Auto-Expand Categories</strong><br>
              <span class="muted">Keeps all main sections expanded automatically.</span>
            </span>
          </label>
          <label style="display:flex; align-items:flex-start; gap:0.5rem; cursor:pointer;">
            <input type="checkbox" id="setting-skip-reset-confirm" ${settings.skipResetConfirm ? "checked" : ""}>
            <span>
              <strong>Skip Reset Confirmation</strong><br>
              <span class="muted">Immediately resets choices without asking for confirmation.</span>
            </span>
          </label>
        </section>
      </div>
    `;
    document.body.appendChild(modal);
}


const transientChoiceStorageKeys = [
    "karma-selected-choices",
    "karma-purchase-modes",
    "karma-permanent-choices",
    "karma-current-life-permanent-choices",
    "karma-previous-life-choices"
];
function clearTransientChoiceStorage() {
    transientChoiceStorageKeys.forEach(key => localStorage.removeItem(key));
}
function resetLifeState() {
    selected.clear();
    stats = generateBirthStats();

    appearanceEthnicity = "";
    attributePointsBought = 0;
    attributePointsSold = 0;
    purchaseModes = {};
    permanentChoices.clear();
    currentLifePermanentChoices.clear();
    previousLifeChoices.clear();
    cursedChoices.clear();
    removedCurses.clear();
    previousLifeBuild = null;
    activeLife = "next";
    nextLifeSnapshot = null;
    summaryView = "next-life";
    clearTransientChoiceStorage();
    clearUnavailableSelections();
    customCompanions = [];
    localStorage.removeItem("karma-custom-companions");

}

function addDefaultChoiceMetadata(content) {
    const defaultItems = new Map(DEFAULT.sections.flatMap(section => section.items.map(item => [item.id, item])));
    content.sections?.forEach(section => section.items?.forEach(item => {
        const source = defaultItems.get(item.id);
        if (item.modifiers === undefined && source?.modifiers) item.modifiers = clone(source.modifiers);
        if (item.worldAffinities === undefined && source?.worldAffinities) item.worldAffinities = clone(source.worldAffinities);
        if (item.localToWorlds) {
            item.worldAffinities = item.worldAffinities || {};
            item.localToWorlds.forEach(worldId => {
                item.worldAffinities[worldId] = 100;
            });
            delete item.localToWorlds;
        }
    }));
    const ethnicity = content.sections.find(section => section.id === "appearance-ethnicity");
    if (ethnicity) ethnicity.items = [];
    return content;
}
function migratePatronSections(content) {
    const oldAlignment = content.sections.find(section => section.id === "patron-alignment");
    if (!oldAlignment) return content;
    if (oldAlignment?.items.some(item => item.id.startsWith("alignment-"))) return content;
    const oldPatrons = new Map((oldAlignment?.items || []).map(item => [item.id, item]));
    const newPatrons = clone(DEFAULT.sections.find(section => section.id === "patron-choices"));
    const defaultPatronIds = new Set(newPatrons.items.map(item => item.id));
    newPatrons.items.forEach(item => {
        const old = oldPatrons.get(item.id);
        if (old) Object.assign(item, clone(old));
    });
    oldPatrons.forEach((item, id) => {
        if (!defaultPatronIds.has(id)) newPatrons.items.push(clone(item));
    });
    const alignment = clone(DEFAULT.sections.find(section => section.id === "patron-alignment"));
    const alignmentIndex = content.sections.findIndex(section => section.id === "patron-alignment");
    if (alignmentIndex < 0) {
        const pastIndex = content.sections.findIndex(section => section.id === "karma");
        content.sections.splice(pastIndex < 0 ? 0 : pastIndex, 0, alignment, newPatrons);
    } else {
        content.sections.splice(alignmentIndex, 1, alignment, newPatrons);
    }
    content.sections = content.sections.filter((section, index) =>
        section.id !== "patron-choices" || index === content.sections.findIndex(item => item.id === "patron-choices")
    );
    return content;
}
function placePatronAfterPast(content) {
    const patronSections = content.sections.filter(section => section.id.startsWith("patron-"));
    if (!patronSections.length) return content;
    content.sections = content.sections.filter(section => !section.id.startsWith("patron-"));
    const pastIndex = content.sections.findIndex(section => section.id === "karma");
    content.sections.splice(pastIndex < 0 ? 0 : pastIndex + 1, 0, ...patronSections);
    const patronChoices = content.sections.find(section => section.id === "patron-choices");
    if (patronChoices) patronChoices.mode = "multiple";
    return content;
}
function migrateSelectedPatron(selectedItems, oldData) {
    const patronSection = oldData.sections.find(section => section.id === "patron-alignment");
    const selectedIds = new Set(selectedItems);
    patronSection?.items.forEach(item => {
        if (item.id.startsWith("alignment-")) selectedIds.delete(item.id);
    });
    return selectedIds;
}
function captureCurrentLifeState() {
    return {
        data: clone(data),
        selected: [...selected],
        customCompanions: clone(customCompanions),
        points,
        stats: { ...stats },
        attributePointsBought,
        attributePointsSold,
        appearanceEthnicity,
        purchaseModes: { ...purchaseModes },
        permanentChoices: [...permanentChoices],
        currentLifePermanentChoices: [...currentLifePermanentChoices],
        previousLifeChoices: [...previousLifeChoices],
        cursedChoices: [...cursedChoices],
        removedCurses: [...removedCurses]
    };
}

function restoreLifeState(snap) {
    if (snap.data?.sections) data = clone(snap.data);
    selected = new Set(snap.selected || []);
    customCompanions = Array.isArray(snap.customCompanions) ? clone(snap.customCompanions) : [];
    points = Number(snap.points) || 0;
    stats = { ...(snap.stats || {}) };
    attributePointsBought = Number(snap.attributePointsBought) || 0;
    attributePointsSold = Number(snap.attributePointsSold) || 0;
    appearanceEthnicity = String(snap.appearanceEthnicity || "");
    purchaseModes = { ...(snap.purchaseModes || {}) };
    permanentChoices = new Set(snap.permanentChoices || []);
    currentLifePermanentChoices = new Set(snap.currentLifePermanentChoices || []);
    previousLifeChoices = new Set(snap.previousLifeChoices || []);
    cursedChoices = new Set(snap.cursedChoices || []);
    removedCurses = new Set(snap.removedCurses || []);
}

function switchBuilderLife(targetLife) {
    if (targetLife === activeLife) return;

    if (targetLife === "previous") {
        // Save Next Life state before switching into Previous Life
        nextLifeSnapshot = captureCurrentLifeState();

        // Initialize an empty Previous Life if none was imported yet
        if (!previousLifeBuild) {
            previousLifeBuild = {
                data: clone(data),
                selected: [],
                points: 0,
                stats: generateBirthStats(),
                attributePointsBought: 0,
                attributePointsSold: 0,
                appearanceEthnicity: "",
                purchaseModes: {},
                permanentChoices: [],
                cursedChoices: []
            };
        }

        activeLife = "previous";
        restoreLifeState(previousLifeBuild);
        // Clear inherited locks while editing the past life itself
        permanentChoices.clear();
        currentLifePermanentChoices.clear();
        cursedChoices.clear();
        removedCurses.clear();
    } else {
        // Save edited Previous Life back into previousLifeBuild
        previousLifeBuild = captureCurrentLifeState();

        // Restore Next Life and sync changes from the edited Previous Life
        activeLife = "next";
        if (nextLifeSnapshot) restoreLifeState(nextLifeSnapshot);
        syncPreviousLifeToNextLife(previousLifeBuild);
    }

    clearUnavailableSelections();
    save();
    render();
    if ($("#summary-modal").classList.contains("open")) renderSummary();
}

function beginNewLife() {
    if (!confirm("Begin a new life? Your current next-life build will replace the saved previous-life build. Your karma pool remains; choices, companions, and bought or sold attribute points reset. Permanent choices and curses carry forward.")) {
        return;
    }
    if (activeLife === "previous") switchBuilderLife("next");

    previousLifeBuild = captureCurrentLifeState();
    nextLifeSnapshot = null;
    selected.clear();
    customCompanions = [];
    purchaseModes = {};
    permanentChoices.clear();
    currentLifePermanentChoices.clear();
    cursedChoices.clear();
    removedCurses.clear();
    appearanceEthnicity = "";
    attributePointsBought = 0;
    attributePointsSold = 0;
    stats = generateBirthStats();

    syncPreviousLifeToNextLife(previousLifeBuild);
    $("#summary-modal").classList.remove("open");
}

function loadData() {
    try {
        const saved = localStorage.getItem("karma-data");
        const base = localStorage.getItem("karma-data-base");
        const previousDefaults = base ? JSON.parse(base) : null;
        const localContent = saved ? migratePatronSections(JSON.parse(saved)) : clone(DEFAULT);
        const content = placePatronAfterPast(addDefaultChoiceMetadata(saved
            ? window.KARMA_CONTENT_SYNC.merge(DEFAULT, localContent, previousDefaults)
            : localContent));
        localStorage.setItem("karma-data", JSON.stringify(content));
        localStorage.setItem("karma-data-base", JSON.stringify(DEFAULT));
        return content;
    } catch { return clone(DEFAULT) }
}
function loadStats() { try { return JSON.parse(localStorage.getItem("karma-stats")) || {} } catch { return {} } }
function save() {
    localStorage.setItem("karma-custom-companions", JSON.stringify(customCompanions));

    localStorage.setItem("karma-data", JSON.stringify(data));
    localStorage.setItem("karma-points", String(points));
    localStorage.setItem("karma-stats", JSON.stringify(stats));
    localStorage.setItem("karma-attribute-points-bought", String(attributePointsBought));
    localStorage.setItem("karma-attribute-points-sold", String(attributePointsSold));
    localStorage.setItem("karma-appearance-ethnicity", appearanceEthnicity);
}
function escapeHTML(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function formatCost(value) { return String(Number(value.toFixed(3))) }
function costLabel(n) { return n > 0 ? `−${formatCost(n)} pts` : n < 0 ? `+${formatCost(Math.abs(n))} pts` : "Free" }
function selectedWorldType() {
    const section = data.sections.find(item => item.id === "world-type");
    return section?.items.find(item => selected.has(item.id));
}
function selectedSingleChoiceId(sectionId) {
    const section = data.sections.find(item => item.id === sectionId);
    return section?.items.find(item => selected.has(item.id))?.id;
}
function worldAffinity(item, worldId = selectedWorldType()?.id) {
    const affinity = Number(item.worldAffinities?.[worldId]) || 0;
    return Math.max(0, Math.min(100, affinity));
}
function hasLocalPowerAffinity(section, item) {
    return section.id.endsWith("-powers") && worldAffinity(item) > 0;
}
function hasLocalPowerDiscount(section, item) {
    return hasLocalPowerAffinity(section, item) && Number(item.cost) > 0;
}
function purchaseCategory(section) {
    if (section.id === "bad-physique") return "drawbacks";
    if ((section.title || "").startsWith("Physique:")) return "physique";
    if ((section.title || "").startsWith("Background:") || (section.title || "").startsWith("World:")) return "setting";
    if (section.id === "perks") return "perks";
    if (section.id.endsWith("-powers")) return "powers";
    if (section.id === "drawbacks") return "drawbacks";
    return "";
}
function isPermanentDrawback(section, item) {
    const category = purchaseCategory(section);
    return category === "drawbacks" || (category === "setting" && Number(item?.cost) < 0);
}
function canCarryPermanently(section, item) {
    return isPermanentEligible(section) && !isPermanentDrawback(section, item);
}
function isPermanentEligible(section) {
    return Boolean(purchaseCategory(section));
}
function purchaseMode(id) {
    if (purchaseModes[id]) return purchaseModes[id];
    const choice = findChoice(id);
    return choice && isPermanentDrawback(choice.section, choice.item) ? "lifetime" : "permanent";
}
function lifetimeDiscountEligible(section, item) {
    const category = purchaseCategory(section);
    return category === "physique" || category === "perks" || category === "powers"
        || (category === "setting" && Number(item?.cost) >= 0);
}
function baseChoiceCost(item) {
    const conditionalCost = item.costWhenSelected;
    return Number(conditionalCost && selected.has(conditionalCost.choiceId) ? conditionalCost.cost : item.cost) || 0;
}
// Owning only makes sense for things you keep: physique, perks and powers.
function freeItemIsOwned(section, item) {
    const category = purchaseCategory(section);
    return baseChoiceCost(item) === 0 && (category === "physique" || category === "perks" || category === "powers");
}
// "none"  - no purchase concept (patrons, stats, appearance, ...)
// "owned" - already yours (carried permanently, or free and ownable): selectable, no purchase options
// "free"  - costs nothing but owning it makes no sense (drawbacks, world/background): just labelled Free
// "choose"- priced: pick Lifetime or Permanent
function purchaseState(section, item) {
    if (!isPermanentEligible(section)) return "none";
    if (canCarryPermanently(section, item)
        && permanentChoices.has(item.id) && !currentLifePermanentChoices.has(item.id)) return "owned";
    if (baseChoiceCost(item) === 0) return freeItemIsOwned(section, item) ? "owned" : "free";
    return "choose";
}
function isCursedChoice(section, item) {
    return isPermanentDrawback(section, item) && cursedChoices.has(item.id);
}
function enforceSingleChoiceCurses() {
    data.sections.forEach(section => {
        if (section.mode !== "single") return;
        const cursedItem = section.items.find(item => isCursedChoice(section, item));
        if (cursedItem) {
            section.items.forEach(item => selected.delete(item.id));
            selected.add(cursedItem.id);
        }
    });
}

function curseRemovalCost(item) {
    return Math.abs(Number(item.cost) || 0);
}
function displayedCost(section, item) {
    if (isCursedChoice(section, item)) return "Cursed";
    const state = purchaseState(section, item);
    const cost = effectiveCost(section, item);
    const mode = purchaseMode(item.id);
    const purchaseLabel = state === "choose" ? ` · ${mode === "permanent" ? "Permanent" : "Lifetime"}` : "";
    const costText = state === "owned" ? "Owned" : costLabel(cost);
    const loanMultiplier = section.id === "patron-loan" ? patronLoanMultiplier() : 1;
    if (loanMultiplier > 1) return `${costText} · ${loanMultiplier}× (${selectedPatrons().length} patrons)`;
    if (!hasLocalPowerAffinity(section, item)) return `${costText}${purchaseLabel}`;
    const affinity = worldAffinity(item);
    const discount = hasLocalPowerDiscount(section, item) ? affinity / 2 : 0;
    const affinityLabel = Number.isInteger(affinity) ? affinity : affinity.toFixed(1);
    const discountLabel = Number.isInteger(discount) ? discount : discount.toFixed(1);
    return `${costText} · Local (${affinityLabel}% affinity${discount ? `, ${discountLabel}% off` : ""})${purchaseLabel}`;
}
// Each extra patron adds this much to the loan multiplier (1 patron = 1x, 2 = 2x, 3 = 3x ...).
const PATRON_LOAN_STEP = 1;
function selectedPatrons() {
    const section = data.sections.find(item => item.id === "patron-choices");
    return section ? section.items.filter(item => selected.has(item.id)) : [];
}
function selectedPatron() {
    return selectedPatrons()[0];
}
function patronAlignments() {
    return new Set(selectedPatrons().map(patron => patron.alignment).filter(Boolean));
}
// Overall alignment of the chosen patrons. Good and Bad can never be mixed, so
// whichever of those is present wins; Neutral patrons (and You) go with anybody.
function selectedAlignment() {
    const alignments = patronAlignments();
    const alignment = ["good", "evil", "neutral"].find(key => alignments.has(key));
    return alignment ? { alignment } : undefined;
}
function patronLoanMultiplier() {
    return 1 + Math.max(0, selectedPatrons().length - 1) * PATRON_LOAN_STEP;
}
function sectionAvailable(section) {
    if (!settings.showPatrons && section.id.startsWith("patron-")) return false;
    const patrons = selectedPatrons();
    const alignments = patronAlignments();
    if (section.id === "local-power-talent" && !selectedWorldType()) return false;
    if (section.id === "known-world" && !["world-type", "timeline", "genre"].every(selectedSingleChoiceId)) return false;
    // Only show World Companions if a Known World is selected
    if (section.id === "world-companions" && !selectedSingleChoiceId("known-world")) return false;
    if (section.requiresPatron === true && !patrons.length) return false;
    if (typeof section.requiresPatron === "string" && !patrons.some(patron => patron.id === section.requiresPatron)) return false;
    if (section.requiresAlignment === true && !alignments.size) return false;
    if (typeof section.requiresAlignment === "string" && !alignments.has(section.requiresAlignment)) return false;
    return true;
}

function matchesWorldCompatibility(item, multipleField, singleField, selectedId) {
    const compatibleIds = Array.isArray(item[multipleField])
        ? item[multipleField]
        : [item[singleField]];
    return compatibleIds.includes(selectedId);
}

function itemAvailable(section, item) {
    return sectionAvailable(section)
        && (section.id !== "known-world" || (
            matchesWorldCompatibility(item, "worldTypeIds", "worldTypeId", selectedSingleChoiceId("world-type"))
            && matchesWorldCompatibility(item, "timelineIds", "timelineId", selectedSingleChoiceId("timeline"))
            && matchesWorldCompatibility(item, "genreIds", "genreId", selectedSingleChoiceId("genre"))
        ))
        // Filter World Companions by the active Known World
        && (section.id !== "world-companions"
            || item.knownWorldId === "*"
            || item.knownWorldId === selectedSingleChoiceId("known-world"))
        && (section.id === "patron-choices" || !item.alignment || item.alignment === selectedAlignment()?.alignment || section.id === "patron-alignment")
        && (!item.requiresPatron || selectedPatrons().some(patron => patron.id === item.requiresPatron));
}

function choiceIds(value) {
    return (Array.isArray(value) ? value : String(value || "").split(","))
        .map(id => String(id).trim())
        .filter(Boolean);
}
function findChoice(id) {
    for (const section of data.sections) {
        const item = section.items.find(choice => choice.id === id);
        if (item) return { section, item };
    }
    return null;
}
function choiceDisabledReason(section, item, selectedChoices = selected) {
    if (section.mode === "single" && !isCursedChoice(section, item)) {
        const activeCurse = section.items.find(choice => isCursedChoice(section, choice));
        if (activeCurse) {
            return `Locked by curse: ${activeCurse.name}. Remove the curse to choose another option.`;
        }
    }
    const unmetStat = Object.entries(item.requiresStats || {}).find(([id, minimum]) =>
        (Number(stats[id]) || 0) < Number(minimum)
    );
    if (unmetStat) {
        const attribute = data.stats?.attributes.find(entry => entry.id === unmetStat[0]);
        return `Requires ${Number(unmetStat[1])} or more ${attribute?.name || unmetStat[0]}.`;
    }
    if (section.id === "patron-choices" && (item.alignment === "good" || item.alignment === "evil")) {
        const opposite = item.alignment === "good" ? "evil" : "good";
        const clash = selectedPatrons().find(patron => patron.alignment === opposite && patron.id !== item.id);
        if (clash) return `Incompatible with ${clash.name}: Good and Bad patrons can't be combined.`;
    }
    const replacedIds = section.mode === "single"
        ? new Set(section.items.map(choice => choice.id))
        : new Set();
    const availableChoices = new Set([...selectedChoices].filter(id => !replacedIds.has(id)));
    if (selectedChoices.has(item.id)) availableChoices.add(item.id);
    const missing = choiceIds(item.requires).filter(id => !availableChoices.has(id));
    if (missing.length) {
        const names = missing.map(id => findChoice(id)?.item.name || id);
        return `Requires: ${names.join(", ")}.`;
    }
    const conflicts = new Set(choiceIds(item.incompatibleWith));
    for (const id of availableChoices) {
        if (id === item.id) continue;
        const chosen = findChoice(id);
        if (conflicts.has(id) || choiceIds(chosen?.item.incompatibleWith).includes(item.id)) {
            return `Incompatible with ${chosen?.item.name || id}.`;
        }
    }
    return "";
}
function sectionVisible(section) {
    if (!settings.showPatrons && section.id.startsWith("patron-")) return false;
    return sectionAvailable(section) || section.id === "patron-loan" || section.id === "patron-missions";
}

function clearUnavailableSelections() {
    enforceSingleChoiceCurses();
    selected.forEach(id => {
        if (!findChoice(id) || id.startsWith("alignment-")) selected.delete(id);
    });
    data.sections.forEach(section => section.items.forEach(item => {
        if (selected.has(item.id) && !itemAvailable(section, item)) selected.delete(item.id);
    }));
    let changed = true;
    while (changed) {
        changed = false;
        data.sections.forEach(section => section.items.forEach(item => {
            if (selected.has(item.id) && choiceDisabledReason(section, item)) {
                selected.delete(item.id);
                changed = true;
            }
        }));
    }
}
function effectiveCost(section, item) {
    if (isCursedChoice(section, item)) return 0;
    const conditionalCost = item.costWhenSelected;
    const cost = Number(
        conditionalCost && selected.has(conditionalCost.choiceId)
            ? conditionalCost.cost
            : item.cost
    ) || 0;
    let discountedCost = hasLocalPowerDiscount(section, item)
        ? Math.floor(cost * (1 - worldAffinity(item) / 200))
        : cost;
    if (isPermanentEligible(section)) {
        if (purchaseState(section, item) === "owned") return 0;
        const mode = purchaseMode(item.id);
        discountedCost = mode === "permanent"
            ? isPermanentDrawback(section, item) ? discountedCost * 3 : discountedCost
            : lifetimeDiscountEligible(section, item) ? Math.floor(discountedCost / 2) : discountedCost;
    }
    if (section.id === "patron-loan") return discountedCost * patronLoanMultiplier();
    if (section.id !== "karma") return discountedCost;
    const alignment = selectedAlignment()?.alignment;
    if (alignment === "evil") return -discountedCost;
    if (alignment === "good" && discountedCost < 0) return discountedCost * 2;
    return discountedCost;
}
function selectedCost() {
    let total = 0;
    data.sections.forEach(section => section.items.forEach(item => {
        if (selected.has(item.id) && itemAvailable(section, item)) total += effectiveCost(section, item);
    }));
    removedCurses.forEach(id => {
        const choice = findChoice(id);
        if (choice) total += curseRemovalCost(choice.item);
    });
    // Add custom companion karma costs
    customCompanions.forEach(comp => {
        total += Math.max(0, Number(comp.cost) || 0);
    });
    return total;
}

function statMultiplier(id) {
    let multiplier = 1;
    data.sections.forEach(section => section.items.forEach(item => {
        const modifier = Number(item.modifiers?.[id]);
        if (selected.has(item.id) && Number.isFinite(modifier) && modifier > 0) multiplier *= modifier;
    }));
    return multiplier;
}
function formatStat(value) { return String(Number(value.toFixed(2))) }
function allocatedStats() {
    return (data.stats?.attributes || []).reduce((total, attribute) => total + Math.max(0, Number(stats[attribute.id]) || 0), 0);
}
function availableAttributePoints() { return Math.max(0, (Number(data.stats?.starting) || 0) + attributePointsBought - attributePointsSold - allocatedStats()) }
function availableKarma() { return points - selectedCost() - attributePointsBought + attributePointsSold }
function constitutionValue() { return Math.max(0, Number(stats.constitution) || 0) * statMultiplier("constitution") }
function breaksStatLimits(selectedChoices = selected) {
    return data.sections.some(section => section.items.some(item =>
        item.breaksStatLimits && selectedChoices.has(item.id)
    ));
}
function statLimit(attribute, selectedChoices = selected) {
    return attribute.id === "constitution" || breaksStatLimits(selectedChoices) ? Infinity : constitutionValue() * 2;
}
function allocationsWithinStatLimits(selectedChoices = selected) {
    return (data.stats?.attributes || []).every(attribute =>
        attribute.id === "constitution" || (Number(stats[attribute.id]) || 0) <= statLimit(attribute, selectedChoices)
    );
}
function canDecreaseConstitution() {
    const newLimit = Math.max(0, (Number(stats.constitution) || 0) - 1) * statMultiplier("constitution") * 2;
    return breaksStatLimits() || (data.stats?.attributes || []).every(attribute =>
        attribute.id === "constitution" || (Number(stats[attribute.id]) || 0) <= newLimit
    );
}

function rollWeightedBaseStat() {
    const r = Math.random() * 100;
    if (r < 68.0) return 5;                         // ~68.0% -> 5 (Average)
    if (r < 83.8) return 6;                         // ~15.8% -> 6
    if (r < 95.8) return 8;                         // ~12.0% -> 8
    if (r < 98.0) return 10;                        // ~2.2%  -> 10
    if (r < 98.13) return 11;                       // ~0.13% -> 11
    if (r < 98.18) return 12;                       // ~0.05% -> 12
    if (r < 98.183) return 14;                      // ~0.003% -> 14
    if (r < 98.18301) return 18 + Math.floor(Math.random() * 3); // <0.00001% -> 18–20
    return 5;                                       // Remaining ~1.8% -> 5 (Baseline)
}
function rollBalancedBaseStat() {
    const r = Math.random() * 100;

    // Low Rolls (16.0% total)
    if (r < 0.005) return 1;                        // 0.005% -> 1 (matches 14)
    if (r < 0.10) return 2;                         // 0.095% -> 2 (Very Weak — matches 11–12 Monster)
    if (r < 2.00) return 3;                         // 1.90%  -> 3 (Weak — matches 10 Genius)
    if (r < 16.00) return 4;                        // 14.00% -> 4 (Below Average — matches 6 Above Average)

    // Average Baseline (68.0% total)
    if (r < 84.00) return 5;                        // 68.00% -> 5 (Average)

    // High Rolls (16.0% total)
    if (r < 98.00) return 6;                        // 14.00% -> 6 (Above Average — matches 4)
    if (r < 99.90) return 10;                       // 1.90%  -> 10 (Genius — matches 3)
    if (r < 99.96) return 11;                       // 0.06%  -> 11 (Monster)
    if (r < 99.995) return 12;                      // 0.035% -> 12 (Monster)
    if (r < 99.99999) return 14;                    // 0.00499% -> 14 (matches 1)
    return 18 + Math.floor(Math.random() * 3);      // 0.00001% -> 18–20 (Singularity/Apex)
}



function generateBirthStats() {
    const attributes = data.stats?.attributes || [];
    const rolled = {};

    if (settings.statAllocationMode === "standard-30") {
        attributes.forEach(a => { rolled[a.id] = 0; });
        if (data.stats) data.stats.starting = 30;
        return rolled;
    }

    attributes.forEach(a => {
        if (settings.statAllocationMode === "risky-random") {
            rolled[a.id] = rollBalancedBaseStat();
        } else {
            rolled[a.id] = rollWeightedBaseStat();
        }
    });


    const conMultiplier = statMultiplier("constitution");
    const highestOther = Math.max(
        0,
        ...attributes.filter(a => a.id !== "constitution").map(a => rolled[a.id] || 0)
    );
    const minRequiredCon = Math.ceil(highestOther / (2 * conMultiplier));
    if (rolled.constitution !== undefined && rolled.constitution < minRequiredCon) {
        rolled.constitution = minRequiredCon;
    }

    if (data.stats) {
        data.stats.starting = Object.values(rolled).reduce((sum, val) => sum + val, 0);
    }
    return rolled;
}



function statTier(value) {
    if (value < 5) return { name: "Slow", description: "Building the foundation—consistent practice is key." };
    if (value < 6) return { name: "Average", description: "This is average; a solid baseline with steady room to grow." };
    if (value < 8) return { name: "Above Average", description: "Above average—sharp instincts that respond well to focused work." };
    if (value < 10) return { name: "Talented", description: "Talented; natural aptitude is clear and progress comes quickly." };
    if (value < 11) return { name: "Genius", description: "Genius—training will result in soaring results." };
    if (value < 21) return { name: "Monster", description: "A true monster; operates far beyond standard human limits." };
    if (value < 41) return { name: "Apex", description: "Apex predator—dominates the field with overwhelming superiority." };
    if (value < 81) return { name: "Anomaly", description: "An anomaly—breaks every metric and rewrites what is possible." };
    if (value < 161) return { name: "Myth", description: "A living myth—legendary capability whispered about across worlds." };
    return { name: "Singularity", description: "Singularity—transcends the scale entirely; a force unto itself." };
}
    function render() {

        const q = ($("#search")?.value || "").toLowerCase();
        const customCompanionCount = customCompanions.length;
        $("#points").textContent = availableKarma();
        $("#selected-count").textContent = selected.size + customCompanionCount;
        $("#attribute-points").textContent = availableAttributePoints();
        const groups = new Map();
        data.sections.filter(sectionVisible).filter(section =>
            !section.id.startsWith("appearance-") && section.id !== "local-power-talent"
        ).forEach(sec => {
            const title = sec.title || "";
            const group = title.startsWith("Background:") ? ["background", "Background"]
                : title.startsWith("World:") ? ["world", "World"]
                    : title.startsWith("Companions:") ? ["companions", "Companions"]
                        : title.startsWith("Physique:") ? ["physique", "Physique"]
                            : title.startsWith("Powers:") ? ["powers", "Powers"]
                                : title.startsWith("Patron:") ? ["patron", "Patron"]
                                    : title.startsWith("Your Past:") ? ["past", "Your Past"]
                                        : [sec.id, title];

            if (!groups.has(group[0])) groups.set(group[0], { title: group[1], sections: [] });
            groups.get(group[0]).sections.push(sec);
        });

        const lifeBtn = $("#toggle-active-life");
        if (lifeBtn) {
            lifeBtn.textContent = activeLife === "previous"
                ? "Change: Previous Life"
                : "Change: Next Life";
            lifeBtn.classList.toggle("active", activeLife === "previous");
        }
        const heroTitle = document.querySelector("h1");
        if (heroTitle) {
            heroTitle.textContent = activeLife === "previous"
                ? "Edit your previous life."
                : "Build your next life.";
        }

        const world = selectedWorldType();
        if (world && groups.has("powers")) {
            const localItems = data.sections
                .filter(section => section.id.endsWith("-powers"))
                .flatMap(section => section.items
                    .filter(item => worldAffinity(item, world.id) > 0)
                    .map(item => ({ section, item })));
            groups.get("powers").sections.unshift({
                id: "local-powers",
                title: "Powers: Local",
                description: `Powers with an affinity for the ${world.name}. Higher affinity means a larger discount, up to 50%. Choose one here to select the same power in its regular category.`,
                mode: "multiple",
                items: localItems.map(({ item }) => item)
            });
        }
        const renderGroup = (key, group) => {
            const sections = group.sections.map(sec => {
                if (sec.id === "patron-choices") return "";
                const localTalent = sec.id === "local-powers"
                    ? data.sections.find(section => section.id === "local-power-talent")
                    : null;
                const localTalentQuery = "local power talent";
                const showLocalTalent = localTalent && (!q || localTalentQuery.includes(q)
                    || localTalent.items.some(item => `${item.name} ${item.description}`.toLowerCase().includes(q)));
                const localTalentExpanded = showLocalTalent
                    && (openSections.has("local-power-talent") || Boolean(q));
                const localTalentSelectedCount = localTalent?.items.filter(item => selected.has(item.id)).length || 0;
                const localTalentItems = localTalent?.items.filter(item =>
                    itemAvailable(localTalent, item)
                    && (!q || `${item.name} ${item.description}`.toLowerCase().includes(q))
                ) || [];
                const localTalentMarkup = showLocalTalent
                    ? `<section class="section subsection local-talent-section" id="local-power-talent"><button class="section-toggle subsection-toggle" type="button" aria-expanded="${localTalentExpanded}" aria-controls="content-local-power-talent"><span class="section-toggle-main"><span class="section-toggle-title">Local Power Talent</span><span class="section-toggle-meta">Choose one${localTalentSelectedCount ? ` · ${localTalentSelectedCount} selected` : ""}</span></span><span class="section-chevron" aria-hidden="true">${localTalentExpanded ? "−" : "+"}</span></button><div class="section-content" id="content-local-power-talent" ${localTalentExpanded ? "" : "hidden"}><p class="desc">Choose your talent for powers native to the ${escapeHTML(world?.name || "selected world")}. This represents aptitude, not an automatic purchase of a power.</p>${localTalentExpanded ? `<div class="grid">${localTalentItems.map(item => renderCard(localTalent, item)).join("")}</div>` : ""}</div></section>`
                    : "";
                if (sec.id === "patron-alignment") {
                    const patronSection = data.sections.find(section => section.id === "patron-choices");
                    const youPatron = patronSection?.items.find(item => item.id === "patron-you");
                    const showYouPatron = youPatron && (!q || (`${youPatron.name} ${youPatron.description}`).toLowerCase().includes(q));
                    const patronItems = patronSection?.items.filter(item =>
                        item.id !== "patron-you"
                        && item.alignment
                        && itemAvailable(patronSection, item)
                        && (item.name + " " + item.description).toLowerCase().includes(q)
                    ) || [];
                    const alignments = sec.items.filter(item =>
                        (item.name + " " + item.description).toLowerCase().includes(q)
                        || (patronAlignments().has(item.alignment) && patronItems.length > 0)
                    );
                    if (!alignments.length && !patronItems.length && !showYouPatron) return "";
                    const expanded = openSections.has(sec.id) || Boolean(q);
                    const selectedCount = patronSection?.items.filter(item => selected.has(item.id)).length || 0;
                    const alignmentAccordions = alignments.map(item => {
                        const alignmentKey = `alignment-accordion-${item.alignment}`;
                        const alignmentExpanded = openSections.has(alignmentKey) || Boolean(q);
                        const chosenHere = selectedPatrons().filter(patron => patron.alignment === item.alignment);
                        const selectedInAlignment = chosenHere.length > 0;
                        const matchingPatrons = patronItems.filter(patron => patron.alignment === item.alignment);
                        return `<section class="section subsection alignment-option" id="${escapeHTML(alignmentKey)}"><button class="section-toggle subsection-toggle alignment-accordion-toggle" type="button" data-alignment-choice="${escapeHTML(item.id)}" aria-expanded="${alignmentExpanded}" aria-controls="content-${escapeHTML(alignmentKey)}"><span class="section-toggle-main"><span class="section-toggle-title">${escapeHTML(item.name)}</span><span class="section-toggle-meta">${selectedInAlignment ? `Selected · ${escapeHTML(chosenHere.map(patron => patron.name).join(", "))}` : "Browse patrons"}</span></span><span class="section-chevron" aria-hidden="true">${alignmentExpanded ? "−" : "+"}</span></button><div class="section-content alignment-accordion-content" id="content-${escapeHTML(alignmentKey)}" ${alignmentExpanded ? "" : "hidden"}>${alignmentExpanded ? `<p class="desc alignment-perk">${escapeHTML(item.description || "")}</p><div class="patron-choice-list"><h3>Choose any ${escapeHTML(item.name)} patrons</h3><div class="grid">${matchingPatrons.map(patron => renderCard(patronSection, patron)).join("")}</div></div>` : ""}</div></section>`;
                    }).join("");
                    const youChoice = showYouPatron
                        ? `<div class="patron-choice-list you-patron-choice"><h3>A patron from another life</h3><div class="grid">${renderCard(patronSection, youPatron)}</div></div>`
                        : "";
                    return `<section class="section subsection" id="${escapeHTML(sec.id)}"><button class="section-toggle subsection-toggle" type="button" aria-expanded="${expanded}" aria-controls="content-${escapeHTML(sec.id)}"><span class="section-toggle-main"><span class="section-toggle-title">${escapeHTML(sec.title.replace(/^Patron:\s*/, ""))}</span><span class="section-toggle-meta">Choose any${selectedCount ? ` · ${selectedCount} selected${selectedCount > 1 ? ` · loans ${patronLoanMultiplier()}×` : ""}` : ""}</span></span><span class="section-chevron" aria-hidden="true">${expanded ? "−" : "+"}</span></button><div class="section-content" id="content-${escapeHTML(sec.id)}" ${expanded ? "" : "hidden"}><p class="desc">${escapeHTML(sec.description || "")}</p>${youChoice}${alignmentAccordions}</div></section>`;
                }
                const items = sec.items.filter(i => itemAvailable(sec, i) && (i.name + " " + i.description).toLowerCase().includes(q));
                if (sec.id.endsWith("-powers") || sec.id === "local-powers") {
                    items.sort((a, b) => (Number(a.cost) || 0) - (Number(b.cost) || 0));
                }

                const customCompanionMarkup = sec.id === "previous-life-companions" ? `
    <div class="custom-companion-builder">
        <h3>Create a Custom Companion</h3>
        <p class="desc">Want to only bring a specific person on your next journey.</p>
        <div class="custom-companion-form">
        <label>Companion name<input type="text" id="custom-comp-name" placeholder="e.g., your Family"></label>
        <label>Karmic tie<select id="custom-comp-type">
            <option value="Soul Mate">Soul Mate</option>
            <option value="Fated Family">Fated Family</option>
            <option value="Comrade">Comrade</option>
            <option value="World Native">World Native / Custom</option>
        </select></label>
        <label>Karma cost<input type="number" id="custom-comp-cost" min="0" step="5" value="5"></label>
        <label class="custom-companion-description">Description<textarea id="custom-comp-desc" rows="2" placeholder="Describe their personality, abilities, and your karmic bond."></textarea></label>
        <button type="button" id="add-custom-companion" class="primary">Add Custom Companion</button>
        </div>
        ${customCompanions.length ? `<div class="grid custom-companion-list">
        ${customCompanions.map((comp, idx) => `
            <article class="card selected">
            <div class="card-main">
                <div class="card-top">
                <h3>${escapeHTML(comp.name)} <span class="muted">(${escapeHTML(comp.type)})</span></h3>
                <span class="cost spend">−${formatCost(Number(comp.cost) || 0)} pts</span>
                </div>
                <p>${escapeHTML(comp.description || "No description provided.")}</p>
                <button type="button" class="purchase-option" data-remove-custom-comp="${idx}">Remove</button>
            </div>
            </article>
        `).join("")}
        </div>` : ""}
    </div>
    ` : "";


                if (!items.length && !showLocalTalent && !["patron-loan", "patron-missions"].includes(sec.id)
                    && !(sec.id === "world-companions" && !q)) return "";
                const standalone = group.sections.length === 1 && key !== "patron" && key !== "companions";
                const expanded = (standalone ? openGroups.has(key) : openSections.has(sec.id)) || Boolean(q);
                const selectedCount = sec.items.filter(item => itemAvailable(sec, item) && selected.has(item.id)).length
                    + (sec.id === "previous-life-companions" ? customCompanionCount : 0);
                const toggleClass = standalone ? "group-toggle standalone-toggle" : "subsection-toggle";
                const toggleData = standalone ? `data-group="${escapeHTML(key)}"` : "";
                const title = standalone ? group.title : sec.title.replace(/^(?:Patron|Companions):\s*/, "");
                const randomizer = standalone && key === "background"
                    ? '<button type="button" class="background-randomize" data-randomize-background>Randomize background</button>'
                    : standalone && key === "past"
                        ? '<button type="button" class="background-randomize" data-open-previous-summary>Import Previous Life</button>'
                        : "";

                const unavailableMessage = sec.id === "patron-loan" && !selectedPatron()
                    ? "Choose a patron first to access an optional loan."
                    : sec.id === "patron-missions" && !patronAlignments().has("neutral")
                        ? selectedPatron() ? "Missions are only available from Neutral patrons." : "Choose a Neutral patron to unlock missions."
                        : "";
                const emptyWorldCompanionMessage = sec.id === "world-companions" && !items.length && !q
                    ? '<p class="companion-empty-state">No characters have been added for this world yet. You can create a custom companion under Previous Life Companion.</p>'
                    : "";
                return `<section class="section ${standalone ? "" : "subsection"}" id="${escapeHTML(sec.id)}"><button class="section-toggle ${toggleClass}" type="button" ${toggleData} aria-expanded="${expanded}" aria-controls="content-${escapeHTML(sec.id)}"><span class="section-toggle-main"><span class="section-toggle-title">${escapeHTML(title)}</span><span class="section-toggle-meta">${sec.mode === "single" ? "Choose one" : "Choose any"}${selectedCount ? ` · ${selectedCount} selected` : ""}</span></span><span class="section-chevron" aria-hidden="true">${expanded ? "−" : "+"}</span></button><div class="section-content" id="content-${escapeHTML(sec.id)}" ${expanded ? "" : "hidden"}>${randomizer}<p class="desc">${escapeHTML(sec.description || "")}</p>${sec.id === "local-powers" ? localTalentMarkup : ""}${unavailableMessage ? `<p class="desc">${escapeHTML(unavailableMessage)}</p>` : `<div class="grid">${items.map(item => {
                    return renderCard(sec, item);
                }).join("")}</div>${emptyWorldCompanionMessage}${customCompanionMarkup}`}</div></section>`;
            }).filter(Boolean);
            if (!sections.length) return "";
            if (group.sections.length === 1 && key !== "patron" && key !== "companions") return sections.join("");
            const expanded = openGroups.has(key) || Boolean(q) || settings.autoExpandSections;
            const selectedCount = group.sections.reduce((count, sec) => count + sec.items.filter(item => itemAvailable(sec, item) && selected.has(item.id)).length, 0);
            const randomizer = key === "background" ? '<button type="button" class="background-randomize" data-randomize-background>Randomize background</button>' : "";
            const groupSelectedCount = selectedCount + (key === "companions" ? customCompanionCount : 0);
            const groupDescription = key === "companions" ? '<p class="desc companion-intro">Spend Karma to form karmic ties for your next life.</p>' : "";
            return `<section class="section group-section"><button class="section-toggle group-toggle" type="button" data-group="${escapeHTML(key)}" aria-expanded="${expanded}" aria-controls="group-content-${escapeHTML(key)}"><span class="section-toggle-main"><span class="section-toggle-title">${escapeHTML(group.title)}</span>${groupSelectedCount ? `<span class="section-toggle-meta">${groupSelectedCount} selected</span>` : ""}</span><span class="section-chevron" aria-hidden="true">${expanded ? "−" : "+"}</span></button><div class="group-content" id="group-content-${escapeHTML(key)}" ${expanded ? "" : "hidden"}>${randomizer}${groupDescription}${sections.join("")}</div></section>`;
        };
        const renderedKeys = new Set();
        const renderKeys = keys => keys.map(key => {
            const group = groups.get(key);
            if (!group) return "";
            renderedKeys.add(key);
            return renderGroup(key, group);
        }).join("");

        // Inside render() for geneticOpen:
        const geneticOpen = openGroups.has("genetic-predisposition") || Boolean(q) || settings.autoExpandSections;

        const physiqueMarkup = groups.has("physique") ? renderGroup("physique", groups.get("physique")) : "";
        if (groups.has("physique")) renderedKeys.add("physique");
        const geneticSelectedCount = groups.get("physique")?.sections.reduce((count, section) =>
            count + section.items.filter(item => itemAvailable(section, item) && selected.has(item.id)).length, 0
        ) || 0;
        $("#sections-before-genetic").innerHTML = renderKeys(["past", "patron", "world", "companions", "background"]);

        $("#genetic-physique").innerHTML = physiqueMarkup;
        $("#sections-after-genetic").innerHTML = renderKeys(
            [...new Set(["perks", "powers", "drawbacks", ...groups.keys()])]
                .filter(key => !renderedKeys.has(key))
        );
        $("#genetic-predisposition-toggle").setAttribute("aria-expanded", String(geneticOpen));
        $("#genetic-predisposition-toggle").querySelector(".section-toggle-meta").textContent =
            `Physique, attributes, and appearance${geneticSelectedCount ? ` · ${geneticSelectedCount} selected` : ""}`;
        $("#genetic-predisposition-content").hidden = !geneticOpen;
        $("#genetic-predisposition-chevron").textContent = geneticOpen ? "−" : "+";
        $("#stats-toggle").setAttribute("aria-expanded", String(statsOpen));
        $("#stats-content").hidden = !statsOpen;
        $("#stats-chevron").textContent = statsOpen ? "−" : "+";
        renderStats();
    }
function renderCard(section, item) {
    const active = selected.has(item.id), cost = effectiveCost(section, item);
    const reason = choiceDisabledReason(section, item);
    const cursed = isCursedChoice(section, item);
    const removeCurseCost = curseRemovalCost(item);
    const state = purchaseState(section, item);
    const purchaseControls = cursed
        ? `<div class="purchase-options"><button type="button" class="purchase-option curse-removal" data-remove-curse="${escapeHTML(item.id)}" ${!settings.allowNegativeKarma && availableKarma() < removeCurseCost ? "disabled" : ""}>Remove curse · ${costLabel(removeCurseCost)}</button></div>`
        : state === "choose"
            ? `<div class="purchase-options" aria-label="Purchase duration">${["lifetime", "permanent"].map(mode => {
                const currentMode = purchaseMode(item.id);
                const lifetimeLabel = lifetimeDiscountEligible(section, item) ? " · 50% off" : "";
                const modeLabel = mode === "lifetime"
                    ? `Lifetime${lifetimeLabel}`
                    : `Permanent${isPermanentDrawback(section, item) ? " · 3× points" : ""}`;
                return `<button type="button" class="purchase-option" data-purchase-mode="${mode}" data-id="${escapeHTML(item.id)}" aria-pressed="${active && currentMode === mode}" ${reason ? "disabled" : ""}>${modeLabel}</button>`;
            }).join("")}</div>`
            : "";

    const cardCost = cursed ? `Cursed · remove for ${costLabel(removeCurseCost)}` : displayedCost(section, item);
    const owned = state === "owned";
    const cardTag = cursed ? "Cursed"
        : owned && !active ? "Owned"
            : active ? "Selected"
                : reason || "Click to select";
    let description = item.description || "No description yet.";
    const loanMultiplier = section.id === "patron-loan" ? patronLoanMultiplier() : 1;
    if (loanMultiplier > 1) {
        description = description.replace(/^(\d+) points\./, (match, amount) =>
            `${Number(amount) * loanMultiplier} points (${amount} × ${loanMultiplier} patrons).`);
    }
    return `<article class="card ${active ? "selected" : ""} ${reason ? "disabled" : ""}" data-id="${escapeHTML(item.id)}"><div class="card-main" role="button" tabindex="${reason ? "-1" : "0"}" aria-pressed="${active}" aria-disabled="${Boolean(reason)}"><div class="card-top"><h3>${escapeHTML(item.name)}</h3><span class="cost ${(cursed ? removeCurseCost : cost) > 0 ? "spend" : ""}">${escapeHTML(cardCost)}</span></div><p>${escapeHTML(description)}</p><span class="tag">${escapeHTML(cardTag)}</span></div>${purchaseControls}</article>`;
}
function choosePurchaseMode(id, mode) {

    const choice = findChoice(id);
    if (choice.section.mode === "single") {
        if (choice.section.items.some(item => isCursedChoice(choice.section, item) && item.id !== id)) return;
        choice.section.items.forEach(item => item.id !== id && selected.delete(item.id));
    }
    if (!choice || !isPermanentEligible(choice.section) || !["lifetime", "permanent"].includes(mode)) return;
    if (!itemAvailable(choice.section, choice.item) || choiceDisabledReason(choice.section, choice.item)) return;
    if (purchaseState(choice.section, choice.item) !== "choose") return;
    if (choice.section.mode === "single") choice.section.items.forEach(item => selected.delete(item.id));
    selected.add(id);
    purchaseModes[id] = mode;
    if (canCarryPermanently(choice.section, choice.item)) {
        if (mode === "permanent") {
            if (!permanentChoices.has(id)) currentLifePermanentChoices.add(id);
            permanentChoices.add(id);
        } else {
            if (currentLifePermanentChoices.has(id)) permanentChoices.delete(id);
            currentLifePermanentChoices.delete(id);
        }
    } else {
        permanentChoices.delete(id);
        currentLifePermanentChoices.delete(id);
    }
    clearUnavailableSelections();
    save();
    render();
}
function removeCurse(id) {
    const choice = findChoice(id);
    if (!choice || !isCursedChoice(choice.section, choice.item)) return;
    const cost = curseRemovalCost(choice.item);
    if (!settings.allowNegativeKarma && availableKarma() < cost) {
        alert(`Removing this curse costs ${formatCost(cost)} karma.`);
        return;
    }
    selected.delete(id);
    if (currentLifePermanentChoices.has(id)) {
        currentLifePermanentChoices.delete(id);
        permanentChoices.delete(id);
    }
    cursedChoices.delete(id);
    permanentChoices.delete(id);
    purchaseModes[id] = "lifetime";
    removedCurses.add(id);
    clearUnavailableSelections();
    save();
    render();
}

function toggle(id) {
    let sec = data.sections.find(s => s.items.some(i => i.id === id)); if (!sec) return;
    let item = sec.items.find(i => i.id === id);
    if (!itemAvailable(sec, item)) return;
    if (sec.id === "patron-alignment" && selected.has(id)) return;
    if (selected.has(id)) {
        if (isCursedChoice(sec, item)) return;
        if (item.breaksStatLimits && !allocationsWithinStatLimits(new Set([...selected].filter(selectedId => selectedId !== id)))) {
            alert("Reduce other attribute allocations to within the Constitution limit before removing Broken Limits.");
            return;
        }
        selected.delete(id);
        if (currentLifePermanentChoices.has(id)) {
            currentLifePermanentChoices.delete(id);
            permanentChoices.delete(id);
        }
        clearUnavailableSelections();
        save();
        render();
        return;
    }
    if (choiceDisabledReason(sec, item)) return;
    if (sec.mode === "single") {
        if (sec.items.some(i => isCursedChoice(sec, i) && i.id !== id)) return;
        sec.items.forEach(i => i.id !== id && selected.delete(i.id));
    }

    if (sec.mode === "single") sec.items.forEach(i => selected.delete(i.id));
    selected.add(id);
    if (sec.id === "known-world") {
        openGroups.add("companions");
        openSections.add("world-companions");
    }
    const state = purchaseState(sec, item);
    if (state === "choose" && !purchaseModes[id]) {
        purchaseModes[id] = purchaseMode(id);
    }
    if (state === "owned" && permanentChoices.has(id)) purchaseModes[id] = "permanent";
    if (state === "choose" && canCarryPermanently(sec, item) && purchaseMode(id) === "permanent") {
        if (!permanentChoices.has(id)) currentLifePermanentChoices.add(id);
        permanentChoices.add(id);
    }
    clearUnavailableSelections();
    save();
    render();
}
function renderStats() {
    if (!data.stats) return;
    $("#stat-description").textContent = data.stats.description;
    $("#stat-rule").textContent = `Final stats include selected physique multipliers, which stack multiplicatively. ${breaksStatLimits() ? "Broken Limits removes Constitution's allocation cap for other stats." : "Modified Constitution sets the allocation cap for every other stat at twice its value."} Reclaiming a point returns it to your pool; selling one returns 1 karma and permanently removes that point from your pool.`;
    const remaining = availableAttributePoints();
    $("#stat-points-remaining").textContent = `${remaining} attribute ${remaining === 1 ? "point" : "points"} available`;
    $("#buy-stat-point").disabled = !settings.allowNegativeKarma && availableKarma() < 1;
    $("#sell-stat-point").disabled = remaining < 1;
    $("#stat-grid").innerHTML = data.stats.attributes.map(a => {
        const value = Number(stats[a.id]) || 0;
        const multiplier = statMultiplier(a.id);
        const finalValue = value * multiplier;
        const tier = statTier(finalValue);
        const limit = statLimit(a);
        const maxValue = a.id === "constitution"
            ? value + remaining
            : Math.min(limit, value + remaining);
        const limitLabel = a.id === "constitution"
            ? "sets effective cap"
            : breaksStatLimits() ? "no Constitution limit"
                : `max ${formatStat(limit)} allocated`;
        return `<article class="stat-box"><div class="stat-box-heading"><h3>${escapeHTML(a.name)}</h3><span class="stat-value">${formatStat(finalValue)}<span class="stat-limit">${value} allocated · ×${formatStat(multiplier)}</span></span></div><p>${escapeHTML(a.description)}</p><div class="stat-tier"><strong>${escapeHTML(tier.name)}</strong><p>${escapeHTML(tier.description)}</p></div><div class="stat-allocation-control"><label class="stat-number-control">Allocated points<input type="number" class="stat-allocation-input" data-stat="${escapeHTML(a.id)}" value="${value}" min="0" max="${formatStat(maxValue)}" step="1" inputmode="numeric" aria-label="${escapeHTML(a.name)} allocated points"></label><span class="stat-limit">${escapeHTML(limitLabel)}</span></div></article>`;
    }).join("");
    const appearanceSections = data.sections.filter(section => section.id.startsWith("appearance-"));
    const query = ($("#search")?.value || "").toLowerCase();
    const accordionGroups = [
        { id: "face", title: "Face", sections: ["appearance-face"], randomizer: "face" },
        { id: "body-type", title: "Body Type", sections: ["appearance-body-type"], randomizer: "body-type" },
        { id: "height", title: "Height", sections: ["appearance-height"], randomizer: "height" },
        { id: "hair", title: "Hair", sections: ["appearance-hair-color", "appearance-hair-type"], randomizer: "hair" },
        { id: "eyes", title: "Eyes", sections: ["appearance-eye-color", "appearance-eye-shape"], randomizer: "eyes" },
        { id: "teeth", title: "Teeth", sections: ["appearance-teeth"], randomizer: "teeth" }
    ];
    const ethnicitySection = appearanceSections.find(section => section.id === "appearance-ethnicity");
    const accordionMarkup = accordionGroups.map(group => {
        const sections = group.sections.map(id => appearanceSections.find(section => section.id === id)).filter(Boolean);
        const choices = sections.map(section => {
            const items = section.items.filter(item => (item.name + " " + item.description).toLowerCase().includes(query));
            if (!items.length && query) return "";
            const title = sections.length > 1 ? `<h3 class="appearance-subtitle">${escapeHTML(section.title.replace(/^Appearance:\s*/, ""))}</h3>` : "";
            return `${title}<p class="desc">${escapeHTML(section.description || "")}</p><div class="grid">${items.map(item => renderCard(section, item)).join("")}</div>`;
        }).join("");
        if (!choices && query) return "";
        const open = openSections.has(`appearance-${group.id}`) || Boolean(query);
        const selectedCount = sections.reduce((count, section) =>
            count + section.items.filter(item => selected.has(item.id)).length, 0
        );
        return `<section class="section subsection appearance-accordion" id="appearance-${group.id}"><button class="section-toggle subsection-toggle" type="button" aria-expanded="${open}" aria-controls="content-appearance-${group.id}"><span class="section-toggle-main"><span class="section-toggle-title">${escapeHTML(group.title)}</span><span class="section-toggle-meta">${sections.length === 1 ? sections[0].mode === "single" ? "Choose one" : "Choose any" : "Choose features"}${selectedCount ? ` · ${selectedCount} selected` : ""}</span></span><span class="section-chevron" aria-hidden="true">${open ? "−" : "+"}</span></button><div class="section-content appearance-accordion-content" id="content-appearance-${group.id}" ${open ? "" : "hidden"}><button type="button" class="appearance-randomize" data-randomize-appearance="${group.randomizer}">Randomize ${escapeHTML(group.title.toLowerCase())}</button>${choices}</div></section>`;
    }).join("");
    const appearanceOpen = openSections.has("appearance-maxing") || Boolean(query);
    $("#appearance-builder").innerHTML = appearanceSections.length
        ? `<section class="section appearance-maxing" id="appearance-maxing"><button class="section-toggle subsection-toggle appearance-maxing-toggle" type="button" aria-expanded="${appearanceOpen}" aria-controls="content-appearance-maxing"><span class="section-toggle-main"><span class="section-toggle-title" id="appearance-title">Appearance Maxing</span></span><span class="section-chevron" aria-hidden="true">${appearanceOpen ? "−" : "+"}</span></button><div class="section-content appearance-maxing-content" id="content-appearance-maxing" ${appearanceOpen ? "" : "hidden"}><p class="desc">Choose your appearance. Options marked with a requirement unlock when your allocated stats meet it.</p><button type="button" class="appearance-randomize randomize-body" data-randomize-appearance="body">Randomize Body</button><div class="appearance-ethnicity"><label for="appearance-ethnicity-input">Ethnicity</label><p class="desc">${escapeHTML(ethnicitySection?.description || "Describe your heritage, ancestry, and complexion.")}</p><textarea id="appearance-ethnicity-input" rows="3" placeholder="Describe any real-world, mixed, or fictional ethnicity...">${escapeHTML(appearanceEthnicity)}</textarea></div>${accordionMarkup}</div></section>`
        : "";
}
function randomizeAppearance(group) {
    const sectionIds = {
        body: /^appearance-(face|body-type|height|hair-|eye-|teeth)/,
        face: /^appearance-face$/,
        "body-type": /^appearance-body-type$/,
        height: /^appearance-height$/,
        hair: /^appearance-hair-(color|type)$/,
        eyes: /^appearance-eye-(color|shape)$/,
        teeth: /^appearance-teeth$/
    }[group];
    if (!sectionIds) return;
    const sections = data.sections.filter(section => sectionIds.test(section.id));
    sections.forEach(section => section.items.forEach(item => selected.delete(item.id)));
    sections.forEach(section => {
        const available = section.items.filter(item =>
            itemAvailable(section, item) && !choiceDisabledReason(section, item)
        );
        if (available.length) selected.add(available[Math.floor(Math.random() * available.length)].id);
    });
    clearUnavailableSelections();
    save();
    render();
}
function buildData() {
    const currentState = captureCurrentLifeState();
    const nextState = activeLife === "previous" && nextLifeSnapshot
        ? nextLifeSnapshot
        : currentState;
    const previousBuild = activeLife === "previous" ? currentState : previousLifeBuild;
    const nextData = nextState.data || data;
    const findInNextData = id => {
        for (const section of nextData.sections || []) {
            const item = section.items?.find(choice => choice.id === id);
            if (item) return { section, item };
        }
        return null;
    };
    const exportedModes = { ...(nextState.purchaseModes || {}) };
    const exportedPermanentChoices = new Set([...(nextState.permanentChoices || [])].filter(id => {
        const choice = findInNextData(id);
        return choice && canCarryPermanently(choice.section, choice.item);
    }));
    (nextState.currentLifePermanentChoices || []).forEach(id => {
        const choice = findInNextData(id);
        if (choice && canCarryPermanently(choice.section, choice.item)
            && nextState.selected?.includes(id) && exportedModes[id] === "permanent") {
            exportedPermanentChoices.add(id);
        }
    });

    const exportedCursedChoices = new Set([...(nextState.cursedChoices || [])]
        .filter(id => !(nextState.removedCurses || []).includes(id)));
    (nextState.selected || []).forEach(id => {
        const choice = findInNextData(id);
        const mode = exportedModes[id]
            || (choice && isPermanentDrawback(choice.section, choice.item) ? "lifetime" : "permanent");
        if (choice && isPermanentDrawback(choice.section, choice.item) && mode === "permanent") {
            exportedCursedChoices.add(id);
        }
    });

    return {
        data: nextData,
        selected: [...(nextState.selected || [])],
        customCompanions: clone(nextState.customCompanions || []),
        points: nextState.points,
        stats: nextState.stats || {},
        attributePointsBought: nextState.attributePointsBought || 0,
        attributePointsSold: nextState.attributePointsSold || 0,
        appearanceEthnicity: nextState.appearanceEthnicity || "",
        purchaseModes: exportedModes,
        permanentChoices: [...exportedPermanentChoices],
        currentLifePermanentChoices: [...(nextState.currentLifePermanentChoices || [])]
            .filter(id => exportedPermanentChoices.has(id)),
        previousLifeChoices: [...(nextState.previousLifeChoices || [])],
        cursedChoices: [...exportedCursedChoices],
        removedCurses: [...(nextState.removedCurses || [])],
        previousLifeBuild: previousBuild ? clone(previousBuild) : null
    };

}
function exportJSON() {
    const blob = new Blob([JSON.stringify(buildData(), null, 2)], { type: "application/json" });
    download(blob, "karma-build.json");
}
function download(blob, name) { let a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); URL.revokeObjectURL(a.href) }
function selectedChoices() {
    return data.sections.flatMap(section => section.items
        .filter(item => selected.has(item.id) && itemAvailable(section, item))
        .map(item => ({ section, item })));
}
function renderSummary() {
    const choices = selectedChoices();
    const showDescriptions = $("#show-summary-descriptions").checked;
    const grouped = new Map();
    choices.forEach(({ section, item }) => {
        const title = section.id.startsWith("appearance-") ? "Appearance Maxing" : section.title;
        if (!grouped.has(title)) grouped.set(title, []);
        grouped.get(title).push({ section, item });
    });
    if (customCompanions.length) {
        grouped.set("Companions: Custom", customCompanions.map(customCompanion => ({ customCompanion })));
    }
    if (appearanceEthnicity.trim()) {
        if (!grouped.has("Appearance Maxing")) grouped.set("Appearance Maxing", []);
        grouped.get("Appearance Maxing").push({ ethnicity: appearanceEthnicity.trim() });
    }
    const attributeEntries = (data.stats?.attributes || []).map(attribute => {
        const allocated = Math.max(0, Number(stats[attribute.id]) || 0);
        const multiplier = statMultiplier(attribute.id);
        const finalValue = allocated * multiplier;
        const finalLabel = multiplier !== 1 ? ` · final ${formatStat(finalValue)}` : "";
        return `<li><strong>${escapeHTML(attribute.name)}:</strong> ${allocated} allocated${finalLabel}${showDescriptions ? `<p>${escapeHTML(attribute.description || "")}</p>` : ""}</li>`;
    });
    $("#summary-content").innerHTML = grouped.size
        ? `<div class="summary-sections">${[...grouped].map(([title, entries]) => `<section class="summary-section"><h3>${escapeHTML(title)}</h3><ul>${entries.map(entry => {
            if (entry.ethnicity) return `<li><strong>Ethnicity:</strong> ${escapeHTML(entry.ethnicity)}</li>`;
            if (entry.customCompanion) {
                const companion = entry.customCompanion;
                return `<li><strong>${escapeHTML(companion.name)}</strong> <span class="muted">(${escapeHTML(companion.type)} · ${costLabel(Number(companion.cost) || 0)})</span>${showDescriptions && companion.description ? `<p>${escapeHTML(companion.description)}</p>` : ""}</li>`;
            }
            const { section, item } = entry;
            const partLabel = section.id.startsWith("appearance-")
                ? `${escapeHTML(section.title.replace(/^Appearance:\s*/, ""))}: `
                : "";
            return `<li>${partLabel}<strong>${escapeHTML(item.name)}</strong> <span class="muted">(${escapeHTML(displayedCost(section, item))})</span>${showDescriptions ? `<p>${escapeHTML(item.description || "No description provided.")}</p>` : ""}</li>`;
        }).join("")}</ul></section>`).join("")}${attributeEntries.length ? `<section class="summary-section"><h3>Attributes</h3><ul>${attributeEntries.join("")}</ul></section>` : ""}</div>`
        : attributeEntries.length
            ? `<div class="summary-sections"><section class="summary-section"><h3>Attributes</h3><ul>${attributeEntries.join("")}</ul></section></div>`
            : "<p>No choices selected yet.</p>";

    const separator = $("#separate-choice-rows").checked ? "\n" : ", ";
    const titles = choices.map(({ item }) => item.name);
    titles.push(...customCompanions.map(companion => `Custom companion: ${companion.name}`));
    if (appearanceEthnicity.trim()) titles.unshift(`Ethnicity: ${appearanceEthnicity.trim()}`);
    const attributeIds = (data.stats?.attributes || []).map(attribute => {
        const allocated = Math.max(0, Number(stats[attribute.id]) || 0);
        titles.push(`${attribute.name}: ${allocated} allocated`);
        return `stat:${attribute.id}=${allocated}`;
    });
    $("#choice-titles").value = titles.join(separator);
    const choiceIdsWithModes = choices.flatMap(({ section, item }) => isPermanentEligible(section)
        ? [item.id, `purchase-mode:${item.id}=${purchaseMode(item.id)}`]
        : [item.id]);
    const startingStats = Number(data.stats?.starting) || 0;
    $("#choice-ids").value = [
        ...choiceIdsWithModes,
        ...attributeIds,
        `points=${points}`,
        `starting-attribute-points=${startingStats}`,
        `attribute-points-bought=${attributePointsBought}`,
        `attribute-points-sold=${attributePointsSold}`
    ].join(separator);
    renderPreviousLifeSummary(showDescriptions);
}
function renderPreviousLifeSummary(showDescriptions) {
    const build = activeLife === "previous" ? captureCurrentLifeState() : previousLifeBuild;
    const entries = (Array.isArray(build?.selected) ? build.selected : []).map(id => {
        const section = build.data?.sections?.find(candidate => candidate.items?.some(item => item.id === id));
        const item = section?.items.find(candidate => candidate.id === id) || findChoice(id)?.item;
        if (!item) return null;
        return { section, item };
    }).filter(Boolean);
    const groups = new Map();
    entries.forEach(({ section, item }) => {
        const title = section?.title || findChoice(item.id)?.section.title || "Choices";
        if (!groups.has(title)) groups.set(title, []);
        groups.get(title).push({ section: section || findChoice(item.id)?.section, item });
    });
    const content = groups.size
        ? `<div class="summary-sections">${[...groups].map(([title, items]) => `<section class="summary-section"><h3>${escapeHTML(title)}</h3><ul>${items.map(({ section, item }) => {
            const resolvedSection = section || findChoice(item.id)?.section;
            const purchaseEligible = resolvedSection && isPermanentEligible(resolvedSection);
            const mode = purchaseEligible
                ? build.purchaseModes?.[item.id]
                || (isPermanentDrawback(resolvedSection, item) ? "lifetime" : "permanent")
                : "";
            const originalCost = Number(item.cost) || 0;
            const oldCost = mode === "permanent"
                ? (isPermanentDrawback(resolvedSection, item) ? originalCost * 3 : originalCost)
                : mode === "lifetime" && lifetimeDiscountEligible(resolvedSection, item)
                    ? originalCost / 2
                    : originalCost;
            return `<li>
    <strong>${escapeHTML(item.name)}</strong>
    <span class="muted">(${escapeHTML(costLabel(oldCost))}${mode ? ` · ${mode === "permanent" ? "Permanent" : "Lifetime"}` : ""})</span>
    ${purchaseEligible ? `
        <button type="button" class="purchase-option" data-prev-toggle-mode="${escapeHTML(item.id)}">
            Switch to ${mode === "permanent" ? "Lifetime" : "Permanent"}
        </button>` : ""}
    <button type="button" class="purchase-option" data-prev-remove="${escapeHTML(item.id)}">Remove</button>
    ${showDescriptions && item.description ? `<p>${escapeHTML(item.description)}</p>` : ""}
</li>`;
        }).join("")}</ul></section>`).join("")}</div>`
        : `<p>${build ? "No previous-life choices were found in this build." : "Import a saved build JSON to view its previous-life choices."}</p>`;
    $("#previous-life-summary-content").innerHTML = content;
    const oldStats = build?.stats || {};
    const statEntries = (build?.data?.stats?.attributes || data.stats?.attributes || []).map(attribute =>
        `stat:${attribute.id}=${Math.max(0, Number(oldStats[attribute.id]) || 0)}`
    );
    const previousSeparator = $("#separate-previous-life-rows").checked ? "\n" : ", ";
    const oldIdsWithModes = entries.flatMap(({ section, item }) => {
        const resolvedSection = section || findChoice(item.id)?.section;
        if (!resolvedSection || !isPermanentEligible(resolvedSection)) return [item.id];
        const mode = build.purchaseModes?.[item.id]
            || (build.permanentChoices?.includes(item.id) ? "permanent" : "lifetime");
        return [item.id, `purchase-mode:${item.id}=${mode}`];
    });
    const oldTitles = entries.map(({ item }) => item.name);
    if (build?.appearanceEthnicity) {
        oldTitles.unshift(`Ethnicity: ${build.appearanceEthnicity}`);
    }
    (build?.data?.stats?.attributes || data.stats?.attributes || []).forEach(attribute => {
        oldTitles.push(`${attribute.name}: ${Math.max(0, Number(oldStats[attribute.id]) || 0)} allocated`);
    });
    $("#previous-life-choice-titles").value = oldTitles.join(previousSeparator);
    $("#previous-life-choice-ids").value = [...oldIdsWithModes, ...statEntries, `attribute-points-bought=${Math.max(0, Number(build?.attributePointsBought) || 0)}`].join(previousSeparator);
}
function openSummary(view = "next-life") {
    summaryView = view;
    renderSummary();
    $("#choice-import-status").textContent = "";
    updateSummaryView();
    $("#summary-modal").classList.add("open");
}



function updateSummaryView() {
    const previous = summaryView === "previous-life";
    $("#next-life-panel").hidden = previous;
    $("#previous-life-panel").hidden = !previous;
    $("#summary-next-tab").classList.toggle("active", !previous);
    $("#summary-previous-tab").classList.toggle("active", previous);
    $("#summary-next-tab").setAttribute("aria-selected", String(!previous));
    $("#summary-previous-tab").setAttribute("aria-selected", String(previous));
}
function parseBuildText(text) {
    const requested = new Set();
    const importedStats = {};
    const importedModes = {};
    let hasStats = false;
    let importedPoints = null;
    let importedStartingAttributePoints = null;
    let importedAttributePointsBought = null;
    let importedAttributePointsSold = null;
    const errors = [];

    String(text || "").split(/[,\s]+/).filter(Boolean).forEach(token => {
        const statToken = token.match(/^stat:([a-zA-Z0-9_-]+)=(\d+)$/);
        const pointsToken = token.match(/^points=(-?\d+(?:\.\d+)?)$/);
        const startingAttrToken = token.match(/^starting-attribute-points=(\d+)$/);
        const boughtToken = token.match(/^attribute-points-bought=(\d+)$/);
        const soldToken = token.match(/^attribute-points-sold=(\d+)$/);
        const modeToken = token.match(/^purchase-mode:([a-zA-Z0-9_-]+)=(lifetime|permanent)$/);

        if (statToken) {
            const [, id, value] = statToken;
            if (!Number.isSafeInteger(Number(value))) errors.push(`Invalid attribute allocation: ${token}`);
            else if (!data.stats?.attributes.some(attribute => attribute.id === id)) errors.push(`Unknown attribute: ${id}`);
            else {
                importedStats[id] = Number(value);
                hasStats = true;
            }
        } else if (token.startsWith("stat:")) {
            errors.push(`Invalid attribute allocation: ${token}`);
        } else if (pointsToken) {
            importedPoints = Number(pointsToken[1]);
        } else if (token.startsWith("points=")) {
            errors.push(`Invalid points value: ${token}`);
        } else if (startingAttrToken) {
            importedStartingAttributePoints = Number(startingAttrToken[1]);
        } else if (token.startsWith("starting-attribute-points=")) {
            errors.push(`Invalid starting attribute points value: ${token}`);
        } else if (boughtToken) {
            const value = Number(boughtToken[1]);
            if (!Number.isSafeInteger(value)) errors.push(`Invalid bought attribute points value: ${token}`);
            else importedAttributePointsBought = value;
        } else if (token.startsWith("attribute-points-bought=")) {
            errors.push(`Invalid bought attribute points value: ${token}`);
        } else if (soldToken) {
            const value = Number(soldToken[1]);
            if (!Number.isSafeInteger(value)) errors.push(`Invalid sold attribute points value: ${token}`);
            else importedAttributePointsSold = value;
        } else if (token.startsWith("attribute-points-sold=")) {
            errors.push(`Invalid sold attribute points value: ${token}`);
        } else if (modeToken) {
            importedModes[modeToken[1]] = modeToken[2];
        } else if (token.startsWith("purchase-mode:")) {
            errors.push(`Invalid purchase mode: ${token}`);
        } else {
            requested.add(token);
        }
    });

    const unknown = [...requested].filter(id => !findChoice(id));
    if (unknown.length) errors.push(`Unknown choice ID${unknown.length === 1 ? "" : "s"}: ${unknown.join(", ")}`);
    Object.entries(importedModes).forEach(([id]) => {
        const choice = findChoice(id);
        if (!requested.has(id)) errors.push(`Purchase mode without choice ID: ${id}`);
        else if (!choice || !isPermanentEligible(choice.section)) errors.push(`Purchase mode is not valid for choice: ${id}`);
    });

    return {
        requested,
        importedStats,
        importedModes,
        hasStats,
        importedPoints,
        importedStartingAttributePoints,
        importedAttributePointsBought,
        importedAttributePointsSold,
        errors
    };
}

function importChoiceIds() {
    const text = $("#choice-import").value;
    if (!text.trim()) {
        selected.clear();
        previousLifeChoices.clear();
        currentLifePermanentChoices.forEach(id => permanentChoices.delete(id));
        currentLifePermanentChoices.clear();
        purchaseModes = {};
        attributePointsBought = 0;
        attributePointsSold = 0;
        stats = generateBirthStats();

        clearUnavailableSelections();
        save();
        render();
        renderSummary();
        $("#choice-import-status").textContent = "Selections cleared and birth stats re-rolled.";
        return;
    }
    const parsed = parseBuildText(text);
    const {
        requested,
        importedStats,
        importedModes,
        hasStats,
        importedPoints,
        importedStartingAttributePoints,
        importedAttributePointsBought,
        importedAttributePointsSold,
        errors
    } = parsed;
    if (errors.length) {
        $("#choice-import-status").textContent = errors.join("; ");
        return;
    }
    const previous = selected, previousStats = stats, previousModes = purchaseModes;
    const previousPermanentChoices = new Set(permanentChoices);
    const previousCurrentLifePermanentChoices = new Set(currentLifePermanentChoices);
    const previousAttributePointsBought = attributePointsBought;
    const previousPoints = points;
    const previousStartingStats = data.stats?.starting;
    const previousAttributePointsSold = attributePointsSold;
    selected = requested;
    purchaseModes = Object.fromEntries([...requested].flatMap(id => {
        const choice = findChoice(id);
        return choice && isPermanentEligible(choice.section)
            ? [[id, importedModes[id] || (permanentChoices.has(id) ? "permanent" : purchaseMode(id))]]
            : [];
    }));
    [...currentLifePermanentChoices].forEach(id => {
        if (!requested.has(id)) {
            currentLifePermanentChoices.delete(id);
            permanentChoices.delete(id);
        }
    });
    requested.forEach(id => {
        const choice = findChoice(id);
        if (!choice || !canCarryPermanently(choice.section, choice.item)) return;
        if (purchaseModes[id] === "permanent") {
            if (!permanentChoices.has(id)) currentLifePermanentChoices.add(id);
            permanentChoices.add(id);
        } else {
            if (currentLifePermanentChoices.has(id)) permanentChoices.delete(id);
            currentLifePermanentChoices.delete(id);
        }
    });
    if (hasStats) {
        stats = Object.fromEntries(data.stats.attributes.map(attribute => [
            attribute.id,
            importedStats[attribute.id] ?? 0
        ]));
    }
    if (importedPoints !== null) points = importedPoints;
    if (importedStartingAttributePoints !== null && data.stats) {
        data.stats.starting = importedStartingAttributePoints;
    }
    if (importedAttributePointsBought !== null) attributePointsBought = importedAttributePointsBought;
    if (importedAttributePointsSold !== null) attributePointsSold = importedAttributePointsSold;

    let reason = hasStats && !allocationsWithinStatLimits() ? "An attribute exceeds the limit set by Constitution." : "";
    for (const { section, item } of selectedChoices()) {
        if (reason) break;
        const duplicate = section.mode === "single" && section.items.filter(choice => selected.has(choice.id)).length > 1;
        if (duplicate) {
            reason = `Choose only one option in "${section.title}".`;
            break;
        }
        reason = choiceDisabledReason(section, item);
        if (reason) {
            reason = `${item.name}: ${reason}`;
            break;
        }
    }
    if (selectedChoices().length !== requested.size && !reason) reason = "One or more choices are unavailable.";
    if (reason) {
        selected = previous;
        stats = previousStats;
        purchaseModes = previousModes;
        permanentChoices = previousPermanentChoices;
        currentLifePermanentChoices = previousCurrentLifePermanentChoices;
        points = previousPoints;
        if (data.stats && previousStartingStats !== undefined) data.stats.starting = previousStartingStats;
        attributePointsBought = previousAttributePointsBought;
        attributePointsSold = previousAttributePointsSold;
        $("#choice-import-status").textContent = reason;
        return;
    }
    previousLifeChoices.clear();
    clearUnavailableSelections();
    save();
    render();
    renderSummary();
    $("#choice-import-status").textContent = `${selected.size} choice${selected.size === 1 ? "" : "s"}, ${hasStats ? "attribute allocations" : "no attribute allocations"}${importedAttributePointsBought !== null ? `, and ${importedAttributePointsBought} bought attribute points` : ""} imported.`;
}
function syncPreviousLifeToNextLife(updatedBuild) {
    // 1. Roll back items that came from the old previousLifeBuild
    previousLifeChoices.forEach(id => {
        const choice = findChoice(id);
        if (!choice) return;
        if (choice.section.id === "karma") {
            selected.delete(id);
            return;
        }
        if (canCarryPermanently(choice.section, choice.item)) {
            permanentChoices.delete(id);
            if (!currentLifePermanentChoices.has(id)) {
                selected.delete(id);
            }
        }
        if (isPermanentDrawback(choice.section, choice.item)) {
            cursedChoices.delete(id);
            removedCurses.delete(id);
            if (choice.section.mode !== "single") {
                selected.delete(id);
            }
        }
    });

    previousLifeBuild = updatedBuild;
    if (!updatedBuild) {
        previousLifeChoices.clear();
        clearUnavailableSelections();
        save();
        render();
        renderSummary();
        return;
    }

    // 2. Re-apply permanent choices and curses from the updated previous life
    const previousModes = updatedBuild.purchaseModes || {};
    const permanentIds = new Set((updatedBuild.permanentChoices || []).filter(id => {
        const choice = findChoice(id);
        return choice && canCarryPermanently(choice.section, choice.item);
    }));
    const cursedIds = new Set((updatedBuild.cursedChoices || []).filter(id => {
        const choice = findChoice(id);
        return choice && isPermanentDrawback(choice.section, choice.item);
    }));
    let karmaId = null;

    (updatedBuild.selected || []).forEach(id => {
        const choice = findChoice(id);
        if (choice?.section.id === "karma") {
            karmaId = id;
            return;
        }
        if (!choice || !isPermanentEligible(choice.section)) return;
        const defaultMode = isPermanentDrawback(choice.section, choice.item) ? "lifetime" : "permanent";
        const mode = previousModes[id] || (updatedBuild.permanentChoices?.includes(id) ? "permanent" : defaultMode);

        if (isPermanentDrawback(choice.section, choice.item)) {
            if (mode === "permanent") cursedIds.add(id);
        } else if (mode === "permanent" && canCarryPermanently(choice.section, choice.item)) {
            permanentIds.add(id);
        }
    });

    updatedBuild.permanentChoices = [...permanentIds];
    updatedBuild.cursedChoices = [...cursedIds];

    if (karmaId) {
        const karmaSection = data.sections.find(section => section.id === "karma");
        karmaSection?.items.forEach(item => selected.delete(item.id));
        selected.add(karmaId);
    }

    cursedIds.forEach(id => {
        const choice = findChoice(id);
        if (choice?.section.mode !== "single") selected.delete(id);
        currentLifePermanentChoices.delete(id);
        permanentChoices.delete(id);
        cursedChoices.add(id);
    });

    permanentIds.forEach(id => {
        const choice = findChoice(id);
        if (!choice) return;
        permanentChoices.add(id);
        currentLifePermanentChoices.delete(id);
        if (choice.section.mode === "single") {
            choice.section.items.forEach(item => selected.delete(item.id));
        }
        selected.add(id);
    });

    previousLifeChoices = new Set([...permanentIds, ...cursedIds, ...(karmaId ? [karmaId] : [])]);
    clearUnavailableSelections();
    save();
    render();
    renderSummary();
}

function applyPreviousLifeBuild(previousBuild, status) {
    if (!previousBuild || !Array.isArray(previousBuild.selected)) {
        throw new Error("This is not a build with selected choices.");
    }
    const previousModes = previousBuild.purchaseModes || {};
    const permanentIds = new Set();
    const cursedIds = new Set();

    (Array.isArray(previousBuild.permanentChoices) ? previousBuild.permanentChoices : []).forEach(id => {
        const choice = findChoice(id);
        if (choice && canCarryPermanently(choice.section, choice.item)) permanentIds.add(id);
    });

    (Array.isArray(previousBuild.cursedChoices) ? previousBuild.cursedChoices : []).forEach(id => {
        const choice = findChoice(id);
        if (choice && isPermanentDrawback(choice.section, choice.item)) cursedIds.add(id);
    });

    previousBuild.selected.forEach(id => {
        const choice = findChoice(id);
        if (!choice || !isPermanentEligible(choice.section)) return;
        const defaultMode = isPermanentDrawback(choice.section, choice.item) ? "lifetime" : "permanent";
        const mode = previousModes[id] || (previousBuild.permanentChoices?.includes(id) ? "permanent" : defaultMode);
        if (isPermanentDrawback(choice.section, choice.item)) {
            if (mode === "permanent") cursedIds.add(id);
            return;
        }
        if (mode === "permanent" && canCarryPermanently(choice.section, choice.item)) {
            permanentIds.add(id);
        }
    });

    const unavailablePermanent = [...permanentIds].filter(id => {
        const choice = findChoice(id);
        return !choice || !canCarryPermanently(choice.section, choice.item);
    });
    if (unavailablePermanent.length) {
        throw new Error(`Unknown permanent choice${unavailablePermanent.length === 1 ? "" : "s"}: ${unavailablePermanent.join(", ")}`);
    }

    if (activeLife === "previous") {
        switchBuilderLife("next");
    }
    syncPreviousLifeToNextLife(previousBuild);
    status.textContent = `Imported ${permanentIds.size} owned choice${permanentIds.size === 1 ? "" : "s"} and ${cursedIds.size} cursed point-reward choice${cursedIds.size === 1 ? "" : "s"}. Lifetime choices were not selected for you.`;
}

function importPreviousLifeText() {
    const status = $("#previous-life-text-import-status");
    const parsed = parseBuildText($("#previous-life-text-import").value);
    if (parsed.errors.length) {
        status.textContent = parsed.errors.join("; ");
        return;
    }
    if (!parsed.requested.size && !parsed.hasStats && parsed.importedAttributePointsBought === null) {
        status.textContent = "Paste choice IDs, stat allocations, or bought attribute points to import.";
        return;
    }
    const importedStats = parsed.hasStats
        ? Object.fromEntries(data.stats.attributes.map(attribute => [attribute.id, parsed.importedStats[attribute.id] ?? 0]))
        : {};
    const previousBuild = {
        data: clone(data),
        selected: [...parsed.requested],
        stats: importedStats,
        attributePointsBought: parsed.importedAttributePointsBought ?? 0,
        purchaseModes: Object.fromEntries([...parsed.requested].flatMap(id => {
            const choice = findChoice(id);
            return choice && isPermanentEligible(choice.section)
                ? [[id, parsed.importedModes[id] || "lifetime"]]
                : [];
        })),
        permanentChoices: []
    };
    try {
        applyPreviousLifeBuild(previousBuild, status);
    } catch (error) {
        status.textContent = `Could not import previous life: ${error.message}`;
    }
}
function importPreviousLife(file) {
    const reader = new FileReader();
    reader.onload = () => {
        const status = $("#previous-life-import-status");
        try {
            const previousBuild = JSON.parse(reader.result);
            applyPreviousLifeBuild(previousBuild, status);
        } catch (error) {
            status.textContent = `Could not import previous life: ${error.message}`;
        }
    };
    reader.readAsText(file);
}
function importFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const obj = JSON.parse(reader.result);
            if (obj.data) {
                activeLife = "next";
                nextLifeSnapshot = null;
                const legacySelections = migrateSelectedPatron(obj.selected || [], obj.data);
                data = placePatronAfterPast(addDefaultChoiceMetadata(window.KARMA_CONTENT_SYNC.merge(
                    DEFAULT, migratePatronSections(obj.data), null
                )));
                selected = legacySelections;
                points = Number(obj.points) || 0;
                stats = obj.stats || {};
                attributePointsBought = Number(obj.attributePointsBought) || 0;
                attributePointsSold = Number(obj.attributePointsSold) || 0;
                appearanceEthnicity = String(obj.appearanceEthnicity || "");
                customCompanions = Array.isArray(obj.customCompanions)
                    ? obj.customCompanions.filter(companion => companion && typeof companion.name === "string")
                        .map(companion => ({
                            name: companion.name,
                            type: String(companion.type || "Comrade"),
                            cost: Math.max(0, Number(companion.cost) || 0),
                            description: String(companion.description || "")
                        }))
                    : [];
                purchaseModes = obj.purchaseModes && typeof obj.purchaseModes === "object" ? obj.purchaseModes : {};
                permanentChoices = new Set((Array.isArray(obj.permanentChoices) ? obj.permanentChoices : []).filter(id => {
                    const choice = findChoice(id);
                    return choice && canCarryPermanently(choice.section, choice.item);
                }));
                currentLifePermanentChoices = new Set((Array.isArray(obj.currentLifePermanentChoices) ? obj.currentLifePermanentChoices : []).filter(id => permanentChoices.has(id)));
                previousLifeChoices = new Set(Array.isArray(obj.previousLifeChoices) ? obj.previousLifeChoices : []);
                cursedChoices = new Set(Array.isArray(obj.cursedChoices) ? obj.cursedChoices : []);
                removedCurses = new Set(Array.isArray(obj.removedCurses) ? obj.removedCurses : []);
                previousLifeBuild = obj.previousLifeBuild || null;
                selected.forEach(id => {
                    const choice = findChoice(id);
                    if (purchaseModes[id] === "permanent" && choice && canCarryPermanently(choice.section, choice.item)) {
                        if (!permanentChoices.has(id)) currentLifePermanentChoices.add(id);
                        permanentChoices.add(id);
                    } else if (purchaseModes[id] === "lifetime" && choice && canCarryPermanently(choice.section, choice.item)) {
                        if (currentLifePermanentChoices.has(id)) permanentChoices.delete(id);
                        currentLifePermanentChoices.delete(id);
                    }
                });
            } else {
                activeLife = "next";
                nextLifeSnapshot = null;
                data = placePatronAfterPast(addDefaultChoiceMetadata(window.KARMA_CONTENT_SYNC.merge(
                    DEFAULT, migratePatronSections(obj), null
                )));
                selected.clear();
                appearanceEthnicity = "";
                purchaseModes = {};
                permanentChoices.clear();
                currentLifePermanentChoices.clear();
                previousLifeChoices.clear();
                cursedChoices.clear();
                removedCurses.clear();
                previousLifeBuild = null;
            }
            localStorage.setItem("karma-data-base", JSON.stringify(DEFAULT));
            clearUnavailableSelections();
            save();
            render();
            alert("Import complete.");
        } catch (error) {
            alert("Could not import this file: " + error.message);
        }
    };
    reader.readAsText(file);
}
document.addEventListener("click", e => {
    const lifeToggle = e.target.closest("#toggle-active-life");
    if (e.target.closest("#add-custom-companion")) {
        const name = $("#custom-comp-name")?.value.trim();
        const type = $("#custom-comp-type")?.value || "Comrade";
        const cost = Math.max(0, Number($("#custom-comp-cost")?.value) || 0);
        const description = $("#custom-comp-desc")?.value.trim() || "";
        if (!name) {
            alert("Enter a name for your custom companion.");
            return;
        }
        if (!settings.allowNegativeKarma && availableKarma() < cost) {
            alert(`You need ${formatCost(cost)} available karma to form this tie.`);
            return;
        }
        customCompanions.push({ name, type, cost, description });
        save();
        render();
        return;
    }

    const removeCustomComp = e.target.closest("[data-remove-custom-comp]");
    if (removeCustomComp) {
        const index = Number(removeCustomComp.dataset.removeCustomComp);
        customCompanions.splice(index, 1);
        save();
        render();
        return;
    }

    // Inside document.addEventListener("click", e => { ... })
    if (e.target.closest("#open-settings")) {
        $("#settings-modal").classList.add("open");
        e.target.closest("#open-settings")?.setAttribute("aria-expanded", "true");
        return;
    }
    if (e.target.closest("#close-settings") || e.target.id === "settings-modal") {
        $("#settings-modal")?.classList.remove("open");
        $("#open-settings")?.setAttribute("aria-expanded", "false");
        return;
    }
    if (e.target.closest("#reroll-stats-now")) {
        attributePointsBought = 0;
        attributePointsSold = 0;
        stats = generateBirthStats();
        clearUnavailableSelections();
        save();
        render();
        return;
    }

    if (e.target.closest("#buy-stat-point")) {
        if (!settings.allowNegativeKarma && availableKarma() < 1) return;
        attributePointsBought += 1;
        save();
        render();
        return;
    }
    // Update your existing #reset handler to check settings.skipResetConfirm:
    if (e.target.closest("#reset")) {
        if (settings.skipResetConfirm || confirm("Reset this life’s choices, previous-life imports, permanent purchases, stats, appearance notes, and bought or sold attribute points? Spent karma will not be refunded.")) {
            resetLifeState();
            save();
            render();
        }
    }

    if (e.target.closest("#begin-new-life")) {
        beginNewLife();
        return;
    }

    if (lifeToggle) {
        switchBuilderLife(activeLife === "next" ? "previous" : "next");
        return;
    }
    if (e.target.closest("#summary-next-tab")) {
        summaryView = "next-life";
        updateSummaryView();
        return;
    }
    if (e.target.closest("#summary-previous-tab")) {
        summaryView = "previous-life";
        renderSummary();
        updateSummaryView();
        return;
    }
    const curseButton = e.target.closest("[data-remove-curse]");
    if (curseButton) {
        removeCurse(curseButton.dataset.removeCurse);
        return;
    }
    const purchaseOption = e.target.closest("[data-purchase-mode][data-id]");
    if (purchaseOption) {
        choosePurchaseMode(purchaseOption.dataset.id, purchaseOption.dataset.purchaseMode);
        return;
    }
    const card = e.target.closest(".card-main[role=\"button\"]"); if (card) toggle(card.closest(".card[data-id]").dataset.id);
    const alignmentChoice = e.target.closest("[data-alignment-choice]");
    if (alignmentChoice) {
        const accordionId = alignmentChoice.closest(".alignment-option").id;
        const wasOpen = openSections.has(accordionId);
        ["good", "neutral", "evil"].forEach(alignment => openSections.delete(`alignment-accordion-${alignment}`));
        if (!wasOpen) openSections.add(accordionId);
        render();
        return;
    }
    const appearanceRandomizer = e.target.closest("[data-randomize-appearance]");
    if (appearanceRandomizer) {
        randomizeAppearance(appearanceRandomizer.dataset.randomizeAppearance);
        return;
    }
    if (e.target.closest("[data-randomize-background]")) {
        data.sections.filter(section => section.title.startsWith("Background:")).forEach(section => {
            section.items.forEach(item => selected.delete(item.id));
            if (section.items.length) {
                selected.add(section.items[Math.floor(Math.random() * section.items.length)].id);
            }
        });
        save();
        clearUnavailableSelections();
        render();
        return;
    }
    if (e.target.closest("#sell-stat-point")) {
        if (availableAttributePoints() < 1) return;
        attributePointsSold += 1;
        save();
        render();
        return;
    }
    if (e.target.closest("#buy-stat-point")) {
        if (availableKarma() < 1) return;
        attributePointsBought += 1;
        save();
        render();
        return;
    }
    const groupToggle = e.target.closest(".group-toggle");
    if (groupToggle) {
        const key = groupToggle.dataset.group;
        if (openGroups.has(key)) openGroups.delete(key);
        else openGroups.add(key);
        render();
        return;
    }
    if (e.target.closest("#stats-toggle")) { statsOpen = !statsOpen; render(); return }
    const sectionToggle = e.target.closest(".subsection-toggle");
    if (sectionToggle) {
        const section = sectionToggle.closest(".section");
        if (openSections.has(section.id)) openSections.delete(section.id);
        else openSections.add(section.id);
        render();
    }

    const prevToggleBtn = e.target.closest("[data-prev-toggle-mode]");
    if (prevToggleBtn && (previousLifeBuild || activeLife === "previous")) {
        const id = prevToggleBtn.dataset.prevToggleMode;
        const choice = findChoice(id);
        if (!choice) return;
        const build = activeLife === "previous" ? captureCurrentLifeState() : previousLifeBuild;
        const current = build.purchaseModes?.[id]
            || (isPermanentDrawback(choice.section, choice.item) ? "lifetime" : "permanent");
        build.purchaseModes = {
            ...(build.purchaseModes || {}),
            [id]: current === "permanent" ? "lifetime" : "permanent"
        };
        if (activeLife === "previous") {
            purchaseModes = { ...build.purchaseModes };
            previousLifeBuild = captureCurrentLifeState();
            save();
            render();
            if ($("#summary-modal").classList.contains("open")) renderSummary();
        } else {
            syncPreviousLifeToNextLife(build);
        }
        return;
    }

    const prevRemoveBtn = e.target.closest("[data-prev-remove]");
    if (prevRemoveBtn && (previousLifeBuild || activeLife === "previous")) {
        const id = prevRemoveBtn.dataset.prevRemove;
        if (activeLife === "previous") {
            selected.delete(id);
            delete purchaseModes[id];
            previousLifeBuild = captureCurrentLifeState();
            save();
            render();
            if ($("#summary-modal").classList.contains("open")) renderSummary();
        } else {
            previousLifeBuild.selected = previousLifeBuild.selected.filter(itemId => itemId !== id);
            if (previousLifeBuild.purchaseModes) delete previousLifeBuild.purchaseModes[id];
            syncPreviousLifeToNextLife(previousLifeBuild);
        }
        return;
    }

    if (e.target.closest("#summary")) openSummary();
    if (e.target.closest("#close-summary")) $("#summary-modal").classList.remove("open");
    if (e.target.id === "summary-modal") e.target.classList.remove("open");
    if (e.target.closest("#import-choices")) importChoiceIds();
    if (e.target.closest("#import-previous-life-text")) importPreviousLifeText();
    const copyButton = e.target.closest("[data-copy-output]");
    if (copyButton) {
        const output = document.getElementById(copyButton.dataset.copyOutput);
        const status = copyButton.closest("#previous-life-panel")
            ? $("#previous-life-text-import-status")
            : $("#choice-import-status");
        output.select();
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(output.value).then(
                () => { status.textContent = "Copied to clipboard."; },
                () => { status.textContent = "Copy was blocked. Select and copy the text manually."; }
            );
        } else {
            status.textContent = "Select and copy the text manually.";
        }
    }
    if (e.target.closest("#export")) exportJSON();
    if (e.target.closest("#edit-content")) location.href = "editor.html";
    if (e.target.closest("[data-open-previous-summary]")) {
        openSummary("previous-life");
        return;
    }

});
document.addEventListener("change", e => {
    if (e.target.matches(".stat-allocation-input")) {
        const id = e.target.dataset.stat;
        const attribute = data.stats.attributes.find(item => item.id === id);
        const previousValue = Number(stats[id]) || 0;
        const nextValue = e.target.valueAsNumber;
        let error = "";
        const proposedStats = { ...stats, [id]: nextValue };
        if (!Number.isInteger(nextValue) || nextValue < 0) error = "Enter a whole number of 0 or greater.";
        else if (nextValue > previousValue && nextValue - previousValue > availableAttributePoints()) error = "Not enough attribute points available.";
        else if (nextValue > statLimit(attribute)) error = `This stat is limited to ${formatStat(statLimit(attribute))} allocated points.`;
        else if (id === "constitution" && nextValue < previousValue && !breaksStatLimits()) {
            const newLimit = nextValue * statMultiplier("constitution") * 2;
            if (data.stats.attributes.some(item => item.id !== "constitution" && (Number(proposedStats[item.id]) || 0) > newLimit)) {
                error = "Reclaim points from other attributes before lowering Constitution.";
            }
        }
        if (error) {
            alert(error);
            e.target.value = String(previousValue);
            return;
        }
        stats[id] = nextValue;
        clearUnavailableSelections();
        save();
        clearUnavailableSelections();
        save();
        render();
    }
});
document.addEventListener("keydown", e => {
    if (e.key === "Escape" && $("#settings-modal")?.classList.contains("open")) {
        $("#settings-modal").classList.remove("open");
        $("#open-settings")?.setAttribute("aria-expanded", "false");
        return;
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".card-main[role=\"button\"]")) {
        e.preventDefault();
        toggle(e.target.closest(".card[data-id]").dataset.id);
    }
});
document.addEventListener("input", e => {
    if (e.target.id === "search") render();
    if (e.target.id === "appearance-ethnicity-input") {
        appearanceEthnicity = e.target.value;
        save();
        if ($("#summary-modal").classList.contains("open")) renderSummary();
    }
});
document.addEventListener("change", e => {
    if (e.target.id === "separate-choice-rows" || e.target.id === "separate-previous-life-rows" || e.target.id === "show-summary-descriptions") renderSummary();
});
document.addEventListener("change", e => {
    if (e.target.id === "setting-show-patrons") {
        settings.showPatrons = e.target.checked;
        saveSettings();
        clearUnavailableSelections();
        save();
        render();
    } else if (e.target.id === "setting-stat-mode") {
        settings.statAllocationMode = e.target.value;
        saveSettings();
    } else if (e.target.id === "setting-negative-karma") {
        settings.allowNegativeKarma = e.target.checked;
        saveSettings();
        render();
    } else if (e.target.id === "setting-auto-expand") {
        settings.autoExpandSections = e.target.checked;
        saveSettings();
        render();
    } else if (e.target.id === "setting-skip-reset-confirm") {
        settings.skipResetConfirm = e.target.checked;
        saveSettings();
    }
});
$("#import").addEventListener("change", e => { if (e.target.files[0]) importFile(e.target.files[0]); e.target.value = "" });
document.addEventListener("change", e => {
    if (e.target.id !== "import-previous-life-file") return;
    if (e.target.files[0]) importPreviousLife(e.target.files[0]);
    e.target.value = "";
});
$("#save-build").addEventListener("click", () => {
    save();
    download(new Blob([JSON.stringify(buildData(), null, 2)], { type: "application/json" }), "karma-build.json");
});
injectSettingsUI();
resetLifeState();
save();
render();

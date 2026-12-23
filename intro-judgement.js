/* Cinematic CYOA introduction and karmic judgement. */
(function () {
    "use strict";

    const STORAGE_SKIP_KEY = "karma-skip-intro";
    const state = {
        phase: "awakening",
        energy: 18,
        timerId: null,
        timerEndsAt: 0,
        closeTimer: null,
        judgedScore: 0,
        selectedTierId: null,
        answers: {},
        questionPool: [],
        patronMode: null,
        selectedPatronIds: [],
        patronTalkQuestion: null,
        wakeStarted: false,
        questionIndex: 0,
        editingAnswers: false,
        sleepingBuild: false,
        meetingOpenerId: "cautious",

    };

    const tierQuestions = [
        // Minor Good
        {
            id: 'minor-good-1',
            tier: 'minor',
            good: true,
            text: 'Did you treat strangers and service workers with patience and genuine respect?',
        },
        {
            id: 'minor-good-2',
            tier: 'minor',
            good: true,
            text: 'Did you return lost items, correct mistakes in your favor, and stay honest when no one was watching?',
        },
        {
            id: 'minor-good-3',
            tier: 'minor',
            good: true,
            text: 'Did you offer quiet support or a listening ear to friends going through a hard time?',
        },
        {
            id: 'minor-good-4',
            tier: 'minor',
            good: true,
            text: 'Did you let petty insults go and choose peace over holding a grudge?',
        },
        {
            id: 'minor-good-5',
            tier: 'minor',
            good: true,
            text: 'Did you follow through on your commitments even when it became inconvenient?',
        },
        {
            id: 'minor-good-6',
            tier: 'minor',
            good: true,
            text: 'Did you share credit openly and celebrate the success of others without envy?',
        },

        // Minor Bad
        {
            id: 'minor-bad-1',
            tier: 'minor',
            good: false,
            text: 'Did you routinely manipulate guilt people just to get what you wanted?',
        },
        {
            id: 'minor-bad-2',
            tier: 'minor',
            good: false,
            text: 'Did you cut corners, cheat, or freeload at the expense of fair-minded people?',
        },
        {
            id: 'minor-bad-3',
            tier: 'minor',
            good: false,
            text: 'Did you look the other way when someone needed basic help you could have easily given?',
        },
        {
            id: 'minor-bad-4',
            tier: 'minor',
            good: false,
            text: 'Did you spread rumors or twist the truth to damage someone’s reputation?',
        },
        {
            id: 'minor-bad-5',
            tier: 'minor',
            good: false,
            text: 'Did you take your anger and frustrations out on people who didn’t deserve it?',
        },
        {
            id: 'minor-bad-6',
            tier: 'minor',
            good: false,
            text: 'Did you flake on your responsibilities and leave others to clean up your mess?',
        },

        // Medium Good
        {
            id: 'medium-good-1',
            tier: 'medium',
            good: true,
            text: 'Did you give up significant time or money to lift up a struggling community?',
        },
        {
            id: 'medium-good-2',
            tier: 'medium',
            good: true,
            text: 'Did you speak up or intervene to defend someone when doing so put you at personal risk?',
        },
        {
            id: 'medium-good-3',
            tier: 'medium',
            good: true,
            text: 'Did you shelter, mentor, or provide for someone who had nowhere else to turn?',
        },
        {
            id: 'medium-good-4',
            tier: 'medium',
            good: true,
            text: 'Did you walk away from wealth or status rather than take part in corruption?',
        },
        {
            id: 'medium-good-5',
            tier: 'medium',
            good: true,
            text: 'Did you devote your life’s work to healing, teaching, or protecting the vulnerable?',
        },

        // Medium Bad
        {
            id: 'medium-bad-1',
            tier: 'medium',
            good: false,
            text: 'Did you run scams, embezzle funds, or defraud people out of their hard-earned savings?',
        },
        {
            id: 'medium-bad-2',
            tier: 'medium',
            good: false,
            text: 'Did you deliberately destroy someone’s property, business, or livelihood out of spite or greed?',
        },
        {
            id: 'medium-bad-3',
            tier: 'medium',
            good: false,
            text: 'Did you weaponize your authority or influence to silence, intimidate, or crush others?',
        },
        {
            id: 'medium-bad-4',
            tier: 'medium',
            good: false,
            text: 'Did you tear a family apart or cost someone their freedom through lies and false accusations?',
        },
        {
            id: 'medium-bad-5',
            tier: 'medium',
            good: false,
            text: 'Did you build wealth by exploiting addiction, desperation, or human misery?',
        },

        // Major Good
        {
            id: 'major-good-1',
            tier: 'major',
            good: true,
            text: 'Did you step into immediate danger and directly save lives through a single act of bravery?',
        },
        {
            id: 'major-good-2',
            tier: 'major',
            good: true,
            text: 'Did you lead a rescue, relief, that pulled an entire region back from ruin?',
        },
        {
            id: 'major-good-3',
            tier: 'major',
            good: true,
            text: 'Did you pioneer a cure, invention, or movement that ended suffering for a generations?',
        },
        {
            id: 'major-good-4',
            tier: 'major',
            good: true,
            text: 'Did you broker peace and stop a catastrophe that would have claimed countless lives?',
        },
        {
            id: 'major-good-5',
            tier: 'major',
            good: true,
            text: 'Did you give up your own life or freedom so that many others could live?',
        },

        // Major Bad
        {
            id: 'major-bad-1',
            tier: 'major',
            good: false,
            text: 'Did you commit murder, brutal violence, that shattered innocent lives?',
        },
        {
            id: 'major-bad-2',
            tier: 'major',
            good: false,
            text: 'Did you engineer policies that plunged an entire city or nation into poverty?',
        },
        {
            id: 'major-bad-3',
            tier: 'major',
            good: false,
            text: 'Did you manufacture famine, war, and cause mass displacement to serve your own power or ideology?',
        },
        {
            id: 'major-bad-4',
            tier: 'major',
            good: false,
            text: 'Did you build or enforce a regime designed to enslave, torture, or wipe out numerous people?',
        },
        {
            id: 'major-bad-5',
            tier: 'major',
            good: false,
            text: 'Did you knowingly unleash a weapon, plague, and caused a disaster with widespread death?',
        },
    ];


    const images = {
        awakening: "res/pic/soul.webP",
        void: "res/pic/soul_awake.webP",
        stars: "res/pic/soul_awake.webP",
        "patron-select": "res/pic/soul_awake.webP",
        "patron-meeting": "res/pic/soul_awake.webP",
        "contract-no": "res/pic/soul_awake.webP",
        learn: "res/pic/soul_awake.webP",
        "loan-offer": "res/pic/soul_awake.webP",
        "patron": "res/pic/scale.webP"


    };
    const inlineImages = {
        summary: "res/pic/screen.webp"
    };

    function inlineArtHTML(stage) {
        const src = inlineImages[stage];
        if (!src) return "";
        return `<div class="karma-cinematic-inline-art"><img src="${escapeHTML(src)}" alt=""></div>`;
    }


    const karmaTiers = [
        { id: "saint", cost: -100 },
        { id: "paragon", cost: -80 },
        { id: "heroic", cost: -60 },
        { id: "kind", cost: -40 },
        { id: "decent", cost: -20 },
        { id: "neutral", cost: 0 },
        { id: "toxic", cost: 20 },
        { id: "corrupt", cost: 40 },
        { id: "villainous", cost: 60 },
        { id: "monstrous", cost: 80 },
        { id: "abomination", cost: 100 }
    ];

    function escapeHTML(value) {
        return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
    }

    function getBuilderData() {
        if (typeof data !== "undefined" && data?.sections) return data;
        return window.data || window.KARMA_DATA || null;
    }

    function getKarmaTiers() {
        const karmaSection = (getBuilderData()?.sections || []).find(section => section.id === "karma");
        return karmaSection?.items || [];
    }



    function ensureOverlay() {
        if (document.getElementById("karma-intro-overlay")) return;
        const overlay = document.createElement("div");
        overlay.id = "karma-intro-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        document.body.appendChild(overlay);
    }

    function getVeilOpacity() {
        // At 0% energy -> 1.0 (pitch black); at 100% energy -> 0.0 (fully bright)
        return state.phase === "awakening" ? Math.max(0, 1 - (state.energy / 100)) : 0;
    }

    function artHTML(stage) {
        const src = images[stage];
        if (!src) return `<div class="karma-cinematic-art"></div>`;
        const veil = stage === "awakening"
            ? `<div class="karma-cinematic-art-veil" style="opacity:${getVeilOpacity().toFixed(2)}"></div>`
            : "";
        return `<div class="karma-cinematic-art"><img src="${escapeHTML(src)}" alt="">${veil}</div>`;
    }


    function randomFrom(array, count) {
        const copy = [...array];
        const result = [];
        while (copy.length && result.length < count) {
            result.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
        }
        return result;
    }

    function stopWakeTimer() {
        if (state.timerId) clearInterval(state.timerId);
        state.timerId = null;
    }

    function closeIntro() {
        stopWakeTimer();
        const overlay = document.getElementById("karma-intro-overlay");
        if (!overlay || !overlay.classList.contains("open")) return;
        clearTimeout(state.closeTimer);
        overlay.classList.add("closing");
        state.closeTimer = setTimeout(() => {
            overlay.classList.remove("open", "closing");
            state.closeTimer = null;
        }, 380);
    }

    function startSleepingJudgement() {
        stopWakeTimer();
        state.sleepingBuild = true;
        state.answers = {};
        state.judgedScore = 0;
        state.editingAnswers = false;
        buildQuestionPool();
        state.phase = "judgement";
        renderIntro();
    }

    function startWakeTimer() {
        stopWakeTimer();
        state.timerEndsAt = Date.now() + 10000;
        state.timerId = setInterval(() => {
            if (state.phase !== "awakening") return;
            state.energy = Math.max(0, state.energy - 0.18);
            const fill = document.querySelector(".karma-wake-fill");
            const percent = document.querySelector(".karma-wake-percent");
            const veil = document.querySelector(".karma-cinematic-art-veil");
            if (veil) veil.style.opacity = getVeilOpacity().toFixed(2);

            if (fill) fill.style.width = `${Math.round(state.energy)}%`;
            if (percent) percent.textContent = `${Math.round(state.energy)}% awakening`;
            if (state.energy <= 0 || Date.now() >= state.timerEndsAt) startSleepingJudgement();

        }, 100);
    }

    function buildQuestionPool() {
        const minorsGood = randomFrom(tierQuestions.filter(q => q.tier === "minor" && q.good), 3);
        const minorsBad = randomFrom(tierQuestions.filter(q => q.tier === "minor" && !q.good), 3);
        const mediumsGood = randomFrom(tierQuestions.filter(q => q.tier === "medium" && q.good), 2);
        const mediumsBad = randomFrom(tierQuestions.filter(q => q.tier === "medium" && !q.good), 2);
        const majorsGood = randomFrom(tierQuestions.filter(q => q.tier === "major" && q.good), 1);
        const majorsBad = randomFrom(tierQuestions.filter(q => q.tier === "major" && !q.good), 1);
        const pools = [...minorsGood, ...minorsBad, ...mediumsGood, ...mediumsBad, ...majorsGood, ...majorsBad];
        state.questionPool = pools.map(q => ({ ...q, points: rollQuestionPoints(q.tier) }));
        state.questionIndex = 0;
    }

    function rollQuestionPoints(tier) {
        const [minimum, maximum] = tier === "minor" ? [1, 20]
            : tier === "medium" ? [20, 60]
                : [60, 100];
        return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
    }
    function rerollCurrentQuestionPoints() {
        const current = state.questionPool[state.questionIndex];
        if (!current) return;

        let nextPoints = rollQuestionPoints(current.tier);
        // Ensure it rolls a different number than the current one
        while (nextPoints === current.points) {
            nextPoints = rollQuestionPoints(current.tier);
        }

        current.points = nextPoints;
        calculateJudgementScore();
        renderIntro();
    }


    function replaceCurrentQuestion() {
        const current = state.questionPool[state.questionIndex];
        if (!current) return;

        const candidates = tierQuestions.filter(q =>
            q.tier === current.tier
            && q.good === current.good
            && q.text !== current.text
        );
        if (!candidates.length) return;

        const unusedCandidates = candidates.filter(q =>
            !state.questionPool.some((question, index) =>
                index !== state.questionIndex && question.text === q.text
            )
        );
        const availableCandidates = unusedCandidates.length ? unusedCandidates : candidates;
        const replacement = availableCandidates[Math.floor(Math.random() * availableCandidates.length)];
        delete state.answers[current.id];
        state.questionPool[state.questionIndex] = { ...current, text: replacement.text };
        renderIntro();
    }

    function calculateJudgementScore() {
        let score = 0;
        state.questionPool.forEach(q => {
            if (state.answers[q.id] !== true) return;
            score += q.good ? -(q.points || 0) : (q.points || 0);
        });
        state.judgedScore = score;

        const karma = -score;
        if (karma >= 100) return "saint";
        if (karma >= 80) return "paragon";
        if (karma >= 60) return "heroic";
        if (karma >= 40) return "kind";
        if (karma >= 20) return "decent";
        if (karma <= -100) return "abomination";
        if (karma <= -80) return "monstrous";
        if (karma <= -60) return "villainous";
        if (karma <= -40) return "corrupt";
        if (karma <= -20) return "toxic";
        return "neutral";
    }


    function applyTier(tierId, renderAfter = true) {
        const builderData = getBuilderData();
        if (!builderData || typeof selected === "undefined") return;
        const karmaSection = builderData.sections.find(section => section.id === "karma");
        if (!karmaSection) return;
        karmaSection.items.forEach(item => selected.delete(item.id));
        if (tierId) {
            selected.add(tierId);
            const selectedTier = karmaSection.items.find(item => item.id === tierId);
            const tierCost = Number(selectedTier?.cost) || 0;
            const exactPoints = -state.judgedScore;
            if (typeof points !== "undefined") {
                points = exactPoints + tierCost;
                localStorage.setItem("karma-points", String(points));
            }
        }
        if (typeof openGroups !== "undefined") openGroups.add("past");
        if (typeof openSections !== "undefined") openSections.add("karma");
        if (typeof clearUnavailableSelections === "function") clearUnavailableSelections();
        if (renderAfter) {
            if (typeof save === "function") save();
            if (typeof render === "function") render();
        }
    }

    function randomizeSleepingBuild() {
        const builderData = getBuilderData();
        if (typeof selected === "undefined" || !builderData) return;

        selected.clear();
        applyTier(state.selectedTierId, false);

        const sections = builderData.sections;
        const chooseFromSection = sectionId => {
            const section = sections.find(entry => entry.id === sectionId);
            if (!section?.items?.length) return;
            const available = section.items.filter(item =>
                item.cost !== undefined
                && (typeof itemAvailable !== "function" || itemAvailable(section, item))
                && (typeof choiceDisabledReason !== "function" || !choiceDisabledReason(section, item))
            );
            if (!available.length) return;
            selected.add(available[Math.floor(Math.random() * available.length)].id);
        };

        ["world-type", "timeline", "genre"].forEach(chooseFromSection);
        chooseFromSection("known-world");
        ["wealth", "family", "good-physique", "bad-physique", "perks"].forEach(chooseFromSection);

        if (typeof generateBirthStats === "function") {
            stats = generateBirthStats();
            attributePointsBought = 0;
            attributePointsSold = 0;
        }
        if (typeof appearanceEthnicity !== "undefined") appearanceEthnicity = "";
        sections.filter(section => section.id.startsWith("appearance-") && section.id !== "appearance-ethnicity")
            .forEach(section => chooseFromSection(section.id));

        if (typeof clearUnavailableSelections === "function") clearUnavailableSelections();
        if (typeof save === "function") save();
        if (typeof render === "function") render();
        closeIntro();
    }

    function revealKarmaLedger() {
        closeIntro();
        if (typeof updateSummaryView === "function") {
            summaryView = "previous-life";
            updateSummaryView();
        }
        const modal = document.getElementById("summary-modal");
        if (modal) modal.classList.add("open");
        if (typeof renderSummary === "function") renderSummary();
    }

    function getPatrons() {
        return getBuilderData()?.sections.find(section => section.id === "patron-choices")?.items || [];
    }

    function selectedEncounterPatrons() {
        const selectedIds = new Set(state.selectedPatronIds);
        return getPatrons().filter(patron => selectedIds.has(patron.id));
    }

    function patronSelectionHasAlignmentConflict(patrons) {
        const alignments = new Set(patrons.map(patron => patron.alignment));
        return alignments.has("good") && alignments.has("evil");
    }

    function commitEncounterPatrons() {
        const section = getBuilderData()?.sections.find(item => item.id === "patron-choices");
        if (!section || typeof selected === "undefined" || !(selected instanceof Set)) return false;
        const patrons = selectedEncounterPatrons();
        const validCount = state.patronMode === "single" ? patrons.length === 1 : patrons.length >= 2;
        if (!validCount || patronSelectionHasAlignmentConflict(patrons)) return false;

        section.items.forEach(patron => selected.delete(patron.id));
        patrons.forEach(patron => selected.add(patron.id));
        if (typeof clearUnavailableSelections === "function") clearUnavailableSelections();
        if (typeof save === "function") save();
        if (typeof render === "function") render();
        return true;
    }

    function getBanterFirst(patrons) {
        if (patrons.length < 2) return [];
        const selectedIds = new Set(patrons.map(p => p.id));
        const allBanter = getBuilderData()?.patronDialogue?.banter || [];

        const matched = allBanter.filter(entry =>
            entry.patrons.every(id => selectedIds.has(id))
        );

        if (matched.length > 0) {
            return matched.flatMap(entry =>
                entry.lines.map(line => {
                    const speakerObj = patrons.find(p => p.id === line.speaker);
                    return {
                        name: speakerObj ? speakerObj.name : "Patron",
                        text: line.text
                    };
                })
            );
        }

        // Fallback reaction when 2+ patrons notice each other without a custom pair entry
        return [
            {
                name: patrons[0].name,
                text: "...It seems I am not the only one who saw this awakened soul."
            },
            {
                name: patrons[1].name,
                text: "So it would appear so. well then let's introduce ourselves."
            }
        ];
    }

    function orderPatronsForConversation(patrons) {
        const speakOrder = getBuilderData()?.patronDialogue?.speakOrder || {};
        return patrons.slice().sort((a, b) => {
            const orderA = Number(speakOrder[a.id]);
            const orderB = Number(speakOrder[b.id]);
            const normalizedA = Number.isFinite(orderA) ? orderA : Number.MAX_SAFE_INTEGER;
            const normalizedB = Number.isFinite(orderB) ? orderB : Number.MAX_SAFE_INTEGER;
            return normalizedA - normalizedB || patrons.indexOf(a) - patrons.indexOf(b);
        });
    }

    function sortPatronsByOrder(patrons) {
        const orderMap = getBuilderData()?.patronDialogue?.speakOrder || {};
        return [...patrons].sort((a, b) => (orderMap[a.id] ?? 50) - (orderMap[b.id] ?? 50));
    }

    function getDialogueSlot(index, total) {
        if (total <= 1) return "solo";
        if (index === 0) return "first";
        if (index === total - 1) return "last";
        return "middle";
    }

    function getBanterFirst(orderedPatrons) {
        if (orderedPatrons.length < 2) return [];
        const selectedIds = new Set(orderedPatrons.map(p => p.id));
        const allBanter = getBuilderData()?.patronDialogue?.banter || [];

        const matched = allBanter.filter(entry =>
            entry.patrons.every(id => selectedIds.has(id))
        );

        if (matched.length > 0) {
            return matched.flatMap(entry =>
                entry.lines.map(line => {
                    const speakerObj = orderedPatrons.find(p => p.id === line.speaker);
                    return {
                        name: speakerObj ? speakerObj.name : "Patron",
                        text: line.text
                    };
                })
            );
        }

        return [
            {
                name: orderedPatrons[0].name,
                text: "...It seems I am not the only one who answered this call."
            },
            {
                name: orderedPatrons[1].name,
                text: "So it would appear. Let the soul speak first."
            }
        ];
    }

    function patronSpeech(patron, topicId = "intro", slot = "solo") {
        const topicEntry = getBuilderData()?.patronDialogue?.responses?.[patron.id]?.[topicId];

        if (typeof topicEntry === "string") return topicEntry;
        if (topicEntry && typeof topicEntry === "object") {
            return topicEntry[slot] || topicEntry.middle || topicEntry.solo || topicEntry.first || topicEntry.last;
        }

        return String(patron.description || "I have been watching over the paths your life may take.")
            .replace(/^Wants to see /i, "I want to see ")
            .replace(/^Your patron is /i, "I am ");
    }

    function commitEncounterPatrons() {
        const section = getBuilderData()?.sections.find(item => item.id === "patron-choices");
        if (!section || typeof selected === "undefined" || !(selected instanceof Set)) return false;
        const patrons = selectedEncounterPatrons();
        const validCount = state.patronMode === "single" ? patrons.length === 1 : patrons.length >= 2;
        if (!validCount || patronSelectionHasAlignmentConflict(patrons)) return false;

        section.items.forEach(patron => selected.delete(patron.id));
        patrons.forEach(patron => selected.add(patron.id));
        if (typeof clearUnavailableSelections === "function") clearUnavailableSelections();
        if (typeof save === "function") save();
        if (typeof render === "function") render();
        return true;
    }

    function renderPatronDialogue(patrons, userLine, topicId = "intro", includeBanter = false) {
        const orderedPatrons = sortPatronsByOrder(patrons);
        const banter = includeBanter ? getBanterFirst(orderedPatrons) : [];

        return `
            <div class="karma-patron-conversation" aria-label="Conversation with your patron${orderedPatrons.length === 1 ? "" : "s"}">
                <div class="karma-patron-line user"><strong>You</strong><p>${escapeHTML(userLine)}</p></div>
                ${banter.map(b => `
                    <div class="karma-patron-line patron">
                        <strong>${escapeHTML(b.name)}</strong>
                        <p><em>${escapeHTML(b.text)}</em></p>
                    </div>
                `).join("")}
                ${orderedPatrons.map((patron, idx) => {
            const slot = getDialogueSlot(idx, orderedPatrons.length);
            return `
                        <div class="karma-patron-line patron">
                            <strong>${escapeHTML(patron.name)}</strong>
                            <p>${escapeHTML(patronSpeech(patron, topicId, slot))}</p>
                        </div>
                    `;
        }).join("")}
            </div>
        `;
    }

    function simultaneousResponse(patrons, userLine, response = []) {
        const names = patrons.map(patron => patron.name).join(" & ");
        return `
        <div class="karma-patron-conversation" aria-label="Conversation with your patron${patrons.length === 1 ? "" : "s"}">
                <div class="karma-patron-line user"><strong>You</strong><p>${escapeHTML(userLine)}</p></div>
        <div class="karma-patron-line patron">
            <strong>${escapeHTML(names)}</strong>
            <p>${escapeHTML(response)}</p>
        </div>
    `;
    }

    function commitEncounterLoan(loanId) {
        const section = getBuilderData()?.sections.find(item => item.id === "patron-loan");
        const loan = section?.items.find(item => item.id === loanId);
        if (!section || !loan || typeof selected === "undefined" || !(selected instanceof Set)) return false;
        section.items.forEach(item => selected.delete(item.id));
        selected.add(loan.id);
        if (typeof clearUnavailableSelections === "function") clearUnavailableSelections();
        if (!selected.has(loan.id)) return false;
        if (typeof save === "function") save();
        if (typeof render === "function") render();
        return true;
    }

    function declineEncounterLoan() {
        const section = getBuilderData()?.sections.find(item => item.id === "patron-loan");
        if (section && typeof selected !== "undefined" && selected instanceof Set) {
            section.items.forEach(item => selected.delete(item.id));
            if (typeof save === "function") save();
            if (typeof render === "function") render();
        }
        state.phase = "summary";
        renderIntro();
    }

    function updateStarPreview(preview) {
        if (state.phase !== "stars") return;
        const image = document.querySelector("#karma-intro-overlay .karma-cinematic-art img");
        if (!image) return;
        const previewSource = preview === "single" ? "res/pic/patron_star.webp"
            : preview === "multiple" ? "res/pic/patrons_star.webp"
                : images.stars;
        image.src = previewSource;
    }

    function renderIntro() {
        ensureOverlay();
        const overlay = document.getElementById("karma-intro-overlay");
        let content = "";
        let stage = state.phase;

        if (state.phase === "awakening") {
            content = `
                <header class="karma-cinematic-header"><div class="karma-cinematic-kicker">Void</div><button type="button" class="karma-cinematic-btn" data-action="skip">Skip</button></header>
                <main class="karma-cinematic-main">
                    <div class="karma-cinematic-narration">You woke up in the Nothingness. You don't feel your legs, your hands... You can't move, you can't feel anything... You're falling... asleep.</div>
                    <div class="karma-wake-wrap${state.wakeStarted ? "" : " hidden"}"><div class="karma-wake-bar"><div class="karma-wake-fill" style="width:${state.energy}%"></div></div><div class="karma-wake-percent">${Math.round(state.energy)}% awakening</div></div>
                    
                </main>
                
                <footer class="karma-cinematic-footer"><span></span><div class="karma-cinematic-actions"><button type="button" class="karma-cinematic-btn primary" data-action="wake">Wake Up!</button><button type="button" class="karma-cinematic-btn" data-action="sleep">Sleep</button></div><span></span></footer>
            `;
            stopWakeTimer();
        } else if (state.phase === "void") {
            content = `
                <header class="karma-cinematic-header"><div class="karma-cinematic-kicker">The Void</div><button type="button" class="karma-cinematic-btn" data-action="skip">Skip</button></header>
                <main class="karma-cinematic-main">
                    <div class="karma-cinematic-narration">You remember your last moments, your life... your failures, and your successes... You don't want to fall asleep... You return to wakefulness.</div>
                    
                    
                </main>
                <footer class="karma-cinematic-footer"><span><div class="karma-cinematic-dialogue karma-dialogue-spaced">Have you been here before?</div></span>
                
                <div class="karma-cinematic-actions">
                        <button type="button" class="karma-cinematic-btn" data-action="where">Where am I?</button>
                        <button type="button" class="karma-cinematic-btn" data-action="died">This is the void... I've died again.</button>
                    </div>
                <span></span></footer>
            `;
        } else if (state.phase === "judgement") {
            const question = state.questionPool[state.questionIndex];
            if (!question) {
                state.phase = "verdict";
                return renderIntro();
            }
            const answered = state.questionPool.filter(question =>
                Object.hasOwn(state.answers, question.id)
            ).length;
            const allAnswered = state.questionPool.length === answered;
            content = `
                <header class="karma-cinematic-header">
                    <div class="karma-cinematic-kicker">Question ${state.questionIndex + 1} of ${state.questionPool.length} · ${answered} answered</div>
                    <div class="karma-cinematic-actions">
                        <button type="button" class="karma-cinematic-btn" data-action="different-point">change value</button>
                        <button type="button" class="karma-cinematic-btn" data-action="different-question">Different Question</button>
                        ${state.sleepingBuild ? "" : '<button type="button" class="karma-cinematic-btn" data-action="skip">Skip</button>'}
                    </div>
                </header>
                <main class="karma-cinematic-main">
                    ${state.sleepingBuild ? '<div class="karma-cinematic-dialogue karma-sleep-announcement">You Fell Asleep. Your Starting Background, World and genetics and perks are randomized. it\'s up to you to build it.</div>' : ""}
                <div class="karma-cinematic-narration">
                        <p>Recognized... Awakened. Calculating Karma... You're Current Judgement is ${calculateJudgementScore()}</p>
                    </div>
                    <div class="karma-q-list">
                    
                        <article class="karma-q-card">
                            <div class="karma-cinematic-kicker karma-question-label">${question.good ? "Good deed" : "Bad deed"} · ${question.points} karma points</div>
                            <p>${escapeHTML(question.text)}</p>
                            
                        </article>
                    </div>
                    
                </main>
                <footer class="karma-cinematic-footer"><span></span><div class="karma-cinematic-actions">
                ${allAnswered && !state.editingAnswers
                    ? `<div class="karma-cinematic-actions"><button type="button" class="karma-cinematic-btn primary" data-action="verdict">See Verdict</button></div>`
                    : `<button type="button" class="karma-cinematic-btn" data-answer="${question.id}" data-value="true">Yes</button> <button type="button" class="karma-cinematic-btn" data-answer="${question.id}" data-value="false">No</button>${allAnswered ? '<button type="button" class="karma-cinematic-btn primary" data-action="verdict">See Verdict</button>' : ""}`}
                                
                            </div><span></span></footer>
            `;
        } else if (state.phase === "verdict") {
            const tierId = calculateJudgementScore();
            const tiers = getKarmaTiers();
            const selectedTier = tiers.find(tier => tier.id === tierId) || tiers.find(tier => tier.id === "neutral");
            state.selectedTierId = selectedTier?.id || tierId;
            content = state.sleepingBuild ? `
                <header class="karma-cinematic-header"><div class="karma-cinematic-kicker">Sleep's Judgment</div></header>
                <main class="karma-cinematic-main">
                    <div class="karma-cinematic-dialogue">Your soul fell asleep. Your karma is ${-state.judgedScore} points.</div>
                    <div class="karma-cinematic-narration karma-narration-small">
                        Your next world, background, genetic predisposition, and perk will now be chosen at random.
                    </div>
                    
                </main>
                <footer class="karma-cinematic-footer"><span></span><div class="karma-cinematic-actions"><button type="button" class="karma-cinematic-btn primary" data-action="sleep-randomize">Accept random life</button></div><span></span></footer>
            ` : `
                <header class="karma-cinematic-header"><div class="karma-cinematic-kicker">Karma Verdict</div><div class="karma-cinematic-actions"><button type="button" class="karma-cinematic-btn" data-action="change-questions">Change questions</button><button type="button" class="karma-cinematic-btn" data-action="skip">Skip</button></div></header>
                <main class="karma-cinematic-main">
                    <div class="karma-cinematic-dialogue">Finalizing Judgment... Karma: ${-state.judgedScore}</div>
                    <div class="karma-tier-grid">
                        ${tiers.map(tier => `
                            <button type="button" class="karma-tier-option${state.selectedTierId === tier.id ? " selected" : ""}" data-tier="${escapeHTML(tier.id)}">
                                <strong>${escapeHTML(tier.name)}</strong><br><small>${escapeHTML(tier.description || "")}</small>
                            </button>
                        `).join("")}
                    </div>
                    
                </main>
                <footer class="karma-cinematic-footer"><span></span><div class="karma-cinematic-actions"><button type="button" class="karma-cinematic-btn primary" data-action="patron">Continue</button></div><span></span></footer>
            `;
        } else if (state.phase === "patron") {
            content = `
                <header class="karma-cinematic-header"><div class="karma-cinematic-kicker">The Void</div><button type="button" class="karma-cinematic-btn" data-action="skip">Skip</button></header>
                <main class="karma-cinematic-main">
                    <div class="karma-cinematic-dialogue">Do you want more starting points?</div>
                    
                </main>
                <footer class="karma-cinematic-footer"><span></span><div class="karma-cinematic-actions">
                        <button type="button" class="karma-cinematic-btn" data-action="patron-no">No</button>
                        <button type="button" class="karma-cinematic-btn primary" data-action="patron-yes">Yes</button>
                    </div><span></span></footer>
            `;
        } else if (state.phase === "stars") {
            content = `
                <header class="karma-cinematic-header"><div class="karma-cinematic-kicker">The Void</div><button type="button" class="karma-cinematic-btn" data-action="skip">Skip</button></header>
                <main class="karma-cinematic-main">
                    <div class="karma-cinematic-narration">A light approaches through the void. What do You See?</div>
                </main>
                <footer class="karma-cinematic-footer"><span></span>
                <div class="karma-cinematic-actions">
                        <button type="button" class="karma-cinematic-btn" data-action="single-star" data-star-preview="single">A single star</button>
                        <button type="button" class="karma-cinematic-btn" data-action="multiple-stars" data-star-preview="multiple">Multiple stars</button>
                    </div>
                <span></span></footer>
            `;
        } else if (state.phase === "patron-select") {
            const patrons = getPatrons();
            const selectedIds = new Set(state.selectedPatronIds);
            const chosen = patrons.filter(patron => selectedIds.has(patron.id));
            const conflict = patronSelectionHasAlignmentConflict(chosen);
            const enoughPatrons = state.patronMode === "single" ? chosen.length === 1 : chosen.length >= 2;
            const unavailableMessage = state.patronMode === "single"
                ? "Choose one patron to continue."
                : "Choose at least two patrons to continue.";
            const prompt = state.patronMode === "single"
                ? "as You Stared, You knew who they are."
                : "as You Stared, they took form one by one. each needs no introduction to you.";
            content = `
                <header class="karma-cinematic-header"><div class="karma-cinematic-kicker">Choose Your Patron${state.patronMode === "multiple" ? "s" : ""}</div><button type="button" class="karma-cinematic-btn" data-action="skip">Skip</button></header>
                <main class="karma-cinematic-main">
                    <div class="karma-cinematic-narration">${escapeHTML(prompt)}</div>
                    <div class="karma-patron-grid">
                        ${patrons.map(patron => {
                const isSelected = selectedIds.has(patron.id);
                const hasOpposingAlignment = state.patronMode === "multiple" && !isSelected
                    && chosen.some(existing => (
                        (existing.alignment === "good" && patron.alignment === "evil")
                        || (existing.alignment === "evil" && patron.alignment === "good")
                    ));
                return `
                                <button type="button" class="karma-patron-option${isSelected ? " selected" : ""}" data-action="select-patron" data-patron-id="${escapeHTML(patron.id)}" aria-pressed="${isSelected}" ${hasOpposingAlignment ? "disabled" : ""}>
                                    <strong>${escapeHTML(patron.name)}</strong>
                                    <small>${escapeHTML(patron.description || "")}</small>
                                </button>
                            `;
            }).join("")}
                    </div>
                    ${conflict ? '<div class="karma-patron-selection-status" role="alert">Good and evil patrons cannot be combined.</div>' : ""}
                    ${!enoughPatrons && !conflict ? `<div class="karma-patron-selection-status" role="status">${escapeHTML(unavailableMessage)}</div>` : ""}
                </main>
                <footer class="karma-cinematic-footer"><button type="button" class="karma-cinematic-btn" data-action="patron-back-stars">Back</button><div class="karma-cinematic-actions"><button type="button" class="karma-cinematic-btn primary" data-action="confirm-patrons" ${enoughPatrons && !conflict ? "" : "disabled"}>Meet ${state.patronMode === "multiple" ? "these patrons" : "this patron"}</button></div><span></span></footer>
            `;
        } else if (state.phase === "patron-meeting") {
            const patrons = selectedEncounterPatrons();
            content = `
                <header class="karma-cinematic-header"><div class="karma-cinematic-kicker">The Void</div><button type="button" class="karma-cinematic-btn" data-action="skip">Skip</button></header>
                <main class="karma-cinematic-main">
                    <div class="karma-cinematic-narration">The light takes shape. Your chosen patron${patrons.length > 1 ? "s" : ""} ${patrons.length > 1 ? "meet" : "meets"} your gaze.</div>
                   ${renderPatronDialogue(patrons, "What do you want from me?", "intro", true)}
                    <div class="karma-cinematic-narration karma-narration-small">Your patron can offer starting points through a karma loan, in exchange for their karma to influence your next life.</div>
                </main>
                <footer class="karma-cinematic-footer"><span></span><div class="karma-cinematic-actions">
                        <button type="button" class="karma-cinematic-btn primary" data-action="contract-yes">Discuss a loan</button>
                        <button type="button" class="karma-cinematic-btn" data-action="learn">Ask a question</button>
                        <button type="button" class="karma-cinematic-btn" data-action="contract-no">Decline the offer</button>
                    </div><span></span></footer>
            `;
        } else if (state.phase === "contract-no") {
            const patrons = selectedEncounterPatrons();
            content = `
                <header class="karma-cinematic-header"><div class="karma-cinematic-kicker">The Void</div><button type="button" class="karma-cinematic-btn" data-action="skip">Skip</button></header>
                <main class="karma-cinematic-main">
                    <div class="karma-cinematic-narration">Your patron waits for your answer.</div>
                    ${renderPatronDialogue(patrons, "What happens if I decline?", "decline", false)}

                </main>
                <footer class="karma-cinematic-footer"><span></span><div class="karma-cinematic-actions">
                        <button type="button" class="karma-cinematic-btn primary" data-action="loan-offer">Show me the loan terms</button>
                        <button type="button" class="karma-cinematic-btn" data-action="learn">Ask another question</button>
                        <button type="button" class="karma-cinematic-btn" data-action="no-loan">Decline</button>
                    </div><span></span></footer>
            `;
        } else if (state.phase === "learn") {
            const patrons = selectedEncounterPatrons();
            const talk = state.patronTalkQuestion || {};
            content = `
                <header class="karma-cinematic-header"><div class="karma-cinematic-kicker">Patron Questions</div><button type="button" class="karma-cinematic-btn" data-action="skip">Skip</button></header>
                <main class="karma-cinematic-main">
                    <div class="karma-cinematic-narration">Ask your patron what you want to know.</div>
                    ${renderPatronDialogue(patrons, talk.question || "I have a question.", talk.topicId || "question-prompt", false)}

                </main>
                <footer class="karma-cinematic-footer"><span></span><div class="karma-cinematic-actions">
                        <button type="button" class="karma-cinematic-btn" data-action="learn-why">Why me?</button>
                        <button type="button" class="karma-cinematic-btn" data-action="learn-place">What is this place?</button>
                        <button type="button" class="karma-cinematic-btn" data-action="learn-karma">Why do good and bad deeds affect points this way?</button>
                        <button type="button" class="karma-cinematic-btn" data-action="back-to-meeting">Back to the conversation</button>
                    </div><span></span></footer>
            `;
        } else if (state.phase === "loan-offer") {
            const patrons = selectedEncounterPatrons();
            const loanItems = getBuilderData()?.sections.find(section => section.id === "patron-loan")?.items || [];
            content = `
                <header class="karma-cinematic-header"><div class="karma-cinematic-kicker">The Loan Offer</div><button type="button" class="karma-cinematic-btn" data-action="skip">Skip</button></header>
                <main class="karma-cinematic-main">
                    ${renderPatronDialogue(
                patrons,
                "What exactly Can you do for me?",
                "what-we-can-do", false
            )}
                    <div class="karma-loan-options">
                        ${loanItems.map(loan => {
                const points = Math.abs(Number(loan.cost) || 0) * patrons.length;
                return `
                                <button type="button" class="karma-patron-option karma-loan-option" data-action="choose-loan" data-loan-id="${escapeHTML(loan.id)}">
                                    <strong>${escapeHTML(loan.name)}</strong>
                                    <span>+${points} starting points</span>
                                    <small>${escapeHTML(loan.description || "")}</small>
                                </button>
                            `;
            }).join("")}
                    </div>
                </main>
                <footer class="karma-cinematic-footer"><button type="button" class="karma-cinematic-btn" data-action="back-to-meeting">Back</button><div class="karma-cinematic-actions"><button type="button" class="karma-cinematic-btn" data-action="open-loan-section">Let me decide in the builder</button><button type="button" class="karma-cinematic-btn primary" data-action="no-loan">No loan</button></div><span></span></footer>
            `;
        } else if (state.phase === "summary") {
            content = `
                <header class="karma-cinematic-header"><div class="karma-cinematic-kicker">Finalizing</div></header>
                <main class="karma-cinematic-main">
                    <div class="karma-cinematic-narration">A Screen Appeared before you. along with the screen, you feel an Innate Understanding of where you Are, What you are and what this place is.</div>
                    
                    ${inlineArtHTML("summary")}
                    
                </main>
                
                <footer class="karma-cinematic-footer"><span></span><div class="karma-cinematic-actions">
                        <button type="button" class="karma-cinematic-btn primary" data-action="enter">You understood — enter the CYOA</button>
                        <button type="button" class="karma-cinematic-btn" data-action="more">You want to know more</button>
                    </div><span></span></footer>
            `;
        } else if (state.phase === "summary-more") {
            content = `
                <header class="karma-cinematic-header"><div class="karma-cinematic-kicker">More to Know</div></header>
                <main class="karma-cinematic-main">
                    <div class="karma-summary-list"><ul>
                       You Are An Awakened Soul, A Soul that Overcame the Sleep. Giving you the option to Manually Select Your Next Life
                        <li><strong>Karma Points:</strong> Karma reflects your actions and their outcomes across many possible worlds. Preventing harm can still earn positive karma.</li>
                        <li><strong>Memories:</strong> You do not automatically keep memories of a past life; purchase an appropriate perk or physique to retain them.</li>
                        <li><strong>The Void:</strong> You forget that the Void existed after reincarnation.</li>
                        <li><strong>Natural Manifestation:</strong> Purchased abilities and talents manifest naturally in the next world and fit its rules.</li>
                        <li><strong>Out-of-World Powers:</strong> Powers that do not naturally belong in the next world cost more, as fate must provide a plausible source for them.</li>
                        <li><strong>Multiple Reincarnations:</strong> Reincarnating repeatedly can make you more aware of the Karmic System.</li>
                        <li><strong>Companions:</strong> Companions may be souls who have fallen asleep. Their past-life karma is wiped clean, so you may need to rebuild your connection unless it is naturally part of your new life.</li>
                        <li><strong>Patrons:</strong> Patrons do not control your life. A karma loan shares their influence with your fate; larger loans make your life more strongly reflect their principles.</li>
                        <li><strong>Lifetime:</strong> A lifetime choice lasts only for your next life.</li>
                        <li><strong>Permanent:</strong> A permanent choice carries through your soul and future lives according to its rules. Permanent use of a positive-cost item lasts for three lives and rewards three times its karma cost.</li>
                        <li><strong>Dying as a Baby:</strong> This rerolls your life and returns spent points, but you will not remember those lives.</li>
                        <li><strong>Remaining Karma:</strong> Karma does not carry over between lives. Positive karma supports your goals; negative remaining karma becomes bad luck.</li>
                        <li><strong>Natural Birth:</strong> Your previous life is obscured unless you reveal it or someone can infer it through exceptional insight or access to past lives.</li>
                        <li><strong>Mind Control:</strong> Effects such as brainwashing end at death, returning you to your natural state. If they permanently changed your sense of self, that change may remain.</li>
                        <li><strong>Local Powers:</strong> Entering a world grants powers from that world and compatible systems. Carrying them into another life depends on compatibility.</li>
                        <li><strong>Muscle Memory:</strong> Physical memory is erased; you must relearn those skills.</li>
                        <li><strong>Memory Limits:</strong> A human brain can only hold so much. Without an ability or suitable disposition, you may forget details; reincarnation can reunite memories from your lives into one identity.</li>
                        <li><strong>Your Past:</strong> This is your undeniable Past, the judgement upon which your base Points come from.</li>
                        <li><strong>Patron:</strong> Beings of pure karma, everything they touch would cause a cascade following their arrival upon a world. they utilize the awakened to influence the world. in such a way to not destroy them by influencing it with their karmic weight.</li>
                        <li><strong>World:</strong> Represents the World you will arrive in, there are infinite possibilities, probabilities and worlds. you have formed karmic bonds with these worlds specifically.</li>
                        <li><strong>Companions:</strong> People who have a strong karmic tie with you. in such a way that in every life you're in the same world. you're bound to make the same relation ship even in the next life. some may even offer sharing perks in some way.</li>
                        <li><strong>Background:</strong> This Section covers you're family situation. note that this can affect the World Line you're in. for example if you go to your world and picked rich or poverty. this makes it so you reincarnate in a world where that is the case, same goes for family life.</li>
                        <li><strong>Genetic Predisposition:</strong> This Section Represents your Biological Potential or how good your genetics are in a the species your born in. this is still just potential however. it can still be wasted if not unveiled though some are more apparent than others.</li>
                        <li><strong>Perks:</strong> Advantages born from your Karma that protects you or give you undeniable advantage.</li>
                        <li><strong>Powers:</strong> This Section Nudges Fate to allow you to utilize different powers in the world you're in. some appearing out of nowhere, mutations in the local world abilities or even just a crack of fate. the more strange it is to appear in another world the harder it is to use, but if it is compatible, it can boost one another the majority of the time.</li>
                        <li><strong>Drawbacks:</strong> Karmic Stains around you, you can take them in and in turn give you more karma but in exchange this karma now influences your life.</li>
                        </ul></div>
                    
                </main>
                <footer class="karma-cinematic-footer"><span></span><div class="karma-cinematic-actions">
                        <button type="button" class="karma-cinematic-btn" data-action="summary-back">Back</button>
                        <button type="button" class="karma-cinematic-btn primary" data-action="enter">Enter the CYOA</button>
                    </div><span></span></footer>
            `;
        }

        overlay.innerHTML = `<section class="karma-cinematic">${artHTML(stage)}${content}</section>`;
    }

    function openLendSection() {
        closeIntro();
        if (typeof openGroups !== "undefined") openGroups.add("patron");
        if (typeof openSections !== "undefined") openSections.add("patron-loan");
        if (typeof render === "function") render();
        setTimeout(() => document.getElementById("patron-loan")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    }

    function enterCYOA() {
        if (state.sleepingBuild) {
            const tierId = calculateJudgementScore();
            state.selectedTierId = getKarmaTiers().find(tier => tier.id === tierId)?.id || tierId;
            randomizeSleepingBuild();
            return;
        }
        if (state.selectedTierId) applyTier(state.selectedTierId);
        closeIntro();
    }

    document.addEventListener("click", event => {
        const button = event.target.closest("[data-action]");
        if (button) {
            const action = button.dataset.action;
            if (action === "skip") {
                if (!settings.skipIntro && confirm("Always skip the intro on future visits? Choose OK to always skip, or Cancel to skip only this time.")) {
                    settings.skipIntro = true;
                    saveSettings();
                    localStorage.setItem(STORAGE_SKIP_KEY, "1");
                }
                enterCYOA();
                return;
            }
            if (action === "sleep") { startSleepingJudgement(); return; }
            if (action === "wake") {
                if (!state.wakeStarted) {
                    state.wakeStarted = true;
                    startWakeTimer();
                    document.querySelector(".karma-wake-wrap")?.classList.remove("hidden");
                }
                state.energy = Math.min(100, state.energy + 12);
                document.querySelector(".karma-wake-fill").style.width = `${state.energy}%`;
                document.querySelector(".karma-wake-percent").textContent = `${Math.round(state.energy)}% awakening`;
                const veil = document.querySelector(".karma-cinematic-art-veil");
                if (veil) veil.style.opacity = getVeilOpacity().toFixed(2);


                if (state.energy >= 100) {
                    stopWakeTimer();
                    state.phase = "void";
                    renderIntro();
                }
                return;
            }
            if (action === "where") { state.phase = "judgement"; buildQuestionPool(); state.answers = {}; state.questionIndex = 0; state.editingAnswers = false; renderIntro(); return; }
            if (action === "died") { revealKarmaLedger(); return; }
            if (action === "verdict") { state.phase = "verdict"; state.editingAnswers = false; renderIntro(); return; }
            if (action === "sleep-randomize") { randomizeSleepingBuild(); return; }
            if (action === "different-question") { replaceCurrentQuestion(); renderIntro(); return; }
            if (action === "different-point") { rerollCurrentQuestionPoints(); return; }

            if (action === "change-questions") { state.phase = "judgement"; state.questionIndex = 0; state.editingAnswers = true; renderIntro(); return; }
            if (action === "patron") {
                if (state.selectedTierId) applyTier(state.selectedTierId);
                state.phase = "patron";
                renderIntro();
                return;
            }
            if (action === "patron-no") { state.phase = "summary"; renderIntro(); return; }
            if (action === "patron-yes") {
                const patronSection = getBuilderData()?.sections.find(section => section.id === "patron-choices");
                state.selectedPatronIds = typeof selected === "undefined"
                    ? []
                    : (patronSection?.items || []).filter(patron => selected.has(patron.id)).map(patron => patron.id);
                state.patronTalkQuestion = null;
                state.phase = "stars";
                renderIntro();
                return;
            }
            if (action === "single-star" || action === "multiple-stars") {
                state.patronMode = action === "single-star" ? "single" : "multiple";
                if (state.patronMode === "single") state.selectedPatronIds = state.selectedPatronIds.slice(0, 1);
                state.phase = "patron-select";
                renderIntro();
                return;
            }
            if (action === "select-patron") {
                const patronId = button.dataset.patronId;
                if (state.patronMode === "single") {
                    state.selectedPatronIds = [patronId];
                } else if (state.selectedPatronIds.includes(patronId)) {
                    state.selectedPatronIds = state.selectedPatronIds.filter(id => id !== patronId);
                } else {
                    state.selectedPatronIds.push(patronId);
                }
                renderIntro();
                return;
            }
            if (action === "patron-back-stars") { state.phase = "stars"; renderIntro(); return; }
            if (action === "confirm-patrons") {
                if (!commitEncounterPatrons()) {
                    alert("Choose compatible patrons before continuing.");
                    return;
                }
                state.phase = "patron-meeting";
                renderIntro();
                return;
            }
            if (action === "contract-yes" || action === "loan-offer") { state.phase = "loan-offer"; renderIntro(); return; }
            if (action === "contract-no") { state.phase = "contract-no"; renderIntro(); return; }
            if (action === "learn") { state.patronTalkQuestion = null; state.phase = "learn"; renderIntro(); return; }
            if (action === "learn-why") { state.patronTalkQuestion = { question: "Why me?", topicId: "why-me" }; state.phase = "learn"; renderIntro(); return; }
            if (action === "learn-place") { state.patronTalkQuestion = { question: "What is this place?", topicId: "what-is-this-place" }; state.phase = "learn"; renderIntro(); return; }
            if (action === "learn-karma") { state.patronTalkQuestion = { question: "Why do good and bad deeds affect points this way?", topicId: "how-karma-works" }; state.phase = "learn"; renderIntro(); return; }

            if (action === "back-to-meeting") { state.phase = "patron-meeting"; state.patronTalkQuestion = null; renderIntro(); return; }
            if (action === "choose-loan") {
                if (!commitEncounterLoan(button.dataset.loanId)) {
                    alert("That loan option is no longer available. Review the loan choices in the builder.");
                    return;
                }
                openLendSection();
                return;
            }
            if (action === "open-loan-section") { openLendSection(); return; }
            if (action === "no-loan") { declineEncounterLoan(); return; }
            if (action === "enter") { state.phase = "summary"; enterCYOA(); return; }
            if (action === "more") { state.phase = "summary-more"; renderIntro(); return; }
            if (action === "summary-back") { state.phase = "summary"; renderIntro(); return; }
            return;
        }

        const answerButton = event.target.closest("[data-answer]");
        if (answerButton) {
            state.answers[answerButton.dataset.answer] = answerButton.dataset.value === "true";
            state.judgedScore = calculateJudgementScore();
            if (state.questionIndex < state.questionPool.length - 1) {
                state.questionIndex += 1;
            }
            renderIntro();
            return;
        }

        const tierButton = event.target.closest("[data-tier]");
        if (tierButton) {
            state.selectedTierId = tierButton.dataset.tier;
            renderIntro();
        }
    });

    document.addEventListener("pointerover", event => {
        const option = event.target.closest("[data-star-preview]");
        if (!option || (event.relatedTarget && option.contains(event.relatedTarget))) return;
        updateStarPreview(option.dataset.starPreview);
    });

    document.addEventListener("pointerout", event => {
        const option = event.target.closest("[data-star-preview]");
        if (!option || (event.relatedTarget && option.contains(event.relatedTarget))) return;
        updateStarPreview("");
    });

    document.addEventListener("focusin", event => {
        const option = event.target.closest("[data-star-preview]");
        if (option) updateStarPreview(option.dataset.starPreview);
    });

    document.addEventListener("focusout", event => {
        const option = event.target.closest("[data-star-preview]");
        if (option && !(event.relatedTarget && option.contains(event.relatedTarget))) updateStarPreview("");
    });

    document.addEventListener("change", event => {
        if (event.target.id === "intro-dont-show-again") {
            if (event.target.checked) localStorage.setItem(STORAGE_SKIP_KEY, "1");
            else localStorage.removeItem(STORAGE_SKIP_KEY);
        }
    });

    window.KarmaIntro = {
        open(resetAnswers = false) {
            stopWakeTimer();
            clearTimeout(state.closeTimer);
            state.closeTimer = null;
            if (resetAnswers) {
                state.phase = "awakening";
                state.energy = 18;
                state.wakeStarted = false;
                state.sleepingBuild = false;
                state.answers = {};
                state.questionPool = [];
                state.selectedTierId = null;
                state.judgedScore = 0;
                state.questionIndex = 0;
                state.editingAnswers = false;
                state.patronMode = null;
                state.selectedPatronIds = [];
                state.patronTalkQuestion = null;


            }
            ensureOverlay();
            const overlay = document.getElementById("karma-intro-overlay");
            overlay.classList.remove("closing");
            overlay.classList.add("open");
            renderIntro();
        },
        close: closeIntro,
        setImage(stage, src) {
            if (src) images[stage] = src;
            else delete images[stage];
            if (document.getElementById("karma-intro-overlay")?.classList.contains("open")) renderIntro();
        }
    };

    function init() {
        const resetBtn = document.getElementById("reset");
        if (resetBtn?.parentElement && !document.getElementById("open-intro-judgement")) {
            const replayBtn = document.createElement("button");
            replayBtn.id = "open-intro-judgement";
            replayBtn.type = "button";
            replayBtn.textContent = "Intro";
            replayBtn.addEventListener("click", () => window.KarmaIntro.open(true));
            resetBtn.parentElement.insertBefore(replayBtn, resetBtn);
        }
        if (localStorage.getItem(STORAGE_SKIP_KEY) !== "1" && !settings.skipIntro) window.KarmaIntro.open(true);
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();

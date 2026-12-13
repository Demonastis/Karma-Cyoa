if (typeof knownWorldCompanionSection === "undefined"
    || knownWorldCompanionSection.id !== "world-companions") {
    throw new Error("Known-world companion data is missing or invalid.");
}

const existingWorldCompanionsIndex = window.KARMA_DATA.sections.findIndex(
    section => section.id === "world-companions"
);
if (existingWorldCompanionsIndex >= 0) {
    window.KARMA_DATA.sections[existingWorldCompanionsIndex] = knownWorldCompanionSection;
} else {
    const previousLifeCompanionsIndex = window.KARMA_DATA.sections.findIndex(
        section => section.id === "previous-life-companions"
    );
    if (previousLifeCompanionsIndex < 0) {
        throw new Error("Previous-life companions section is missing.");
    }
    window.KARMA_DATA.sections.splice(previousLifeCompanionsIndex, 0, knownWorldCompanionSection);
}

(() => {
    const clone = value => JSON.parse(JSON.stringify(value));
    const owns = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

    function equal(left, right) {
        if (left === right) return true;
        if (left === null || right === null || typeof left !== "object" || typeof right !== "object") return false;
        if (Array.isArray(left) !== Array.isArray(right)) return false;
        const leftKeys = Object.keys(left);
        const rightKeys = Object.keys(right);
        return leftKeys.length === rightKeys.length
            && leftKeys.every(key => owns(right, key) && equal(left[key], right[key]));
    }

    function mergeCollection(defaults = [], local = [], base = []) {
        const defaultById = new Map(defaults.map(item => [item.id, item]));
        const baseById = new Map(base.map(item => [item.id, item]));
        const localById = new Map(local.map(item => [item.id, item]));
        const merged = [];

        local.forEach(item => {
            const defaultItem = defaultById.get(item.id);
            const baseItem = baseById.get(item.id);
            if (!defaultItem && baseItem) {
                if (!equal(item, baseItem)) merged.push(clone(item));
                return;
            }
            merged.push(defaultItem
                ? mergeRecord(defaultItem, item, baseItem)
                : clone(item));
        });

        defaults.forEach(item => {
            if (!localById.has(item.id) && !baseById.has(item.id)) merged.push(clone(item));
        });
        return merged;
    }

    function mergeRecord(defaultRecord, localRecord, baseRecord) {
        const result = {};
        const keys = new Set([
            ...Object.keys(defaultRecord || {}),
            ...Object.keys(localRecord || {}),
            ...Object.keys(baseRecord || {})
        ]);

        keys.forEach(key => {
            if (key === "sections" || key === "items" || key === "attributes") return;
            const hasLocal = owns(localRecord || {}, key);
            const hasBase = owns(baseRecord || {}, key);
            const hasDefault = owns(defaultRecord || {}, key);

            if (hasBase) {
                if (!hasLocal) return;
                if (!equal(localRecord[key], baseRecord[key])) {
                    result[key] = mergeValue(
                        hasDefault ? defaultRecord[key] : undefined,
                        localRecord[key],
                        baseRecord[key]
                    );
                } else if (hasDefault) {
                    result[key] = clone(defaultRecord[key]);
                }
            } else if (hasLocal) {
                result[key] = hasDefault
                    ? mergeValue(defaultRecord[key], localRecord[key], undefined)
                    : clone(localRecord[key]);
            } else if (hasDefault) {
                result[key] = clone(defaultRecord[key]);
            }
        });

        if (defaultRecord?.sections || localRecord?.sections || baseRecord?.sections) {
            result.sections = mergeCollection(
                defaultRecord?.sections,
                localRecord?.sections,
                baseRecord?.sections
            );
        }
        if (defaultRecord?.items || localRecord?.items || baseRecord?.items) {
            result.items = mergeCollection(
                defaultRecord?.items,
                localRecord?.items,
                baseRecord?.items
            );
        }
        if (defaultRecord?.attributes || localRecord?.attributes || baseRecord?.attributes) {
            result.attributes = mergeCollection(
                defaultRecord?.attributes,
                localRecord?.attributes,
                baseRecord?.attributes
            );
        }
        return result;
    }

    function mergeValue(defaultValue, localValue, baseValue) {
        const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
        if (isRecord(defaultValue) && isRecord(localValue)) {
            return mergeRecord(defaultValue, localValue, isRecord(baseValue) ? baseValue : undefined);
        }
        return clone(localValue);
    }

    function isIdCollection(key, defaults, edited) {
        return ["sections", "items", "attributes"].includes(key)
            || [...(defaults || []), ...(edited || [])].some(item => item && typeof item.id === "string");
    }

    function createPatch(defaultValue, editedValue, key = "") {
        if (equal(defaultValue, editedValue)) return null;

        if (Array.isArray(defaultValue) && Array.isArray(editedValue)
            && isIdCollection(key, defaultValue, editedValue)) {
            const defaultsById = new Map(defaultValue.map(item => [item.id, item]));
            const editedById = new Map(editedValue.map(item => [item.id, item]));
            const changes = {};
            editedValue.forEach(item => {
                if (!defaultsById.has(item.id)) {
                    changes[item.id] = { type: "added", value: clone(item) };
                    return;
                }
                const itemPatch = createPatch(defaultsById.get(item.id), item);
                if (itemPatch) changes[item.id] = itemPatch;
            });
            const deleted = defaultValue.filter(item => !editedById.has(item.id)).map(item => item.id);
            const defaultOrder = defaultValue.map(item => item.id);
            const editedOrder = editedValue.map(item => item.id);
            const expectedOrder = [
                ...defaultOrder.filter(id => editedById.has(id)),
                ...editedOrder.filter(id => !defaultsById.has(id))
            ];
            return {
                type: "collection",
                changes,
                deleted,
                ...(equal(expectedOrder, editedOrder) ? {} : { order: editedOrder })
            };
        }

        if (defaultValue && editedValue
            && typeof defaultValue === "object" && typeof editedValue === "object"
            && !Array.isArray(defaultValue) && !Array.isArray(editedValue)) {
            const changes = {};
            const removed = Object.keys(defaultValue).filter(field => !owns(editedValue, field));
            Object.keys(editedValue).forEach(field => {
                const fieldPatch = createPatch(defaultValue[field], editedValue[field], field);
                if (fieldPatch) changes[field] = fieldPatch;
            });
            return { type: "record", changes, removed };
        }

        return { type: "value", value: clone(editedValue) };
    }

    function applyPatch(defaultValue, patch) {
        if (!patch) return clone(defaultValue);
        if (patch.type === "value") return clone(patch.value);
        if (patch.type === "record") {
            const result = clone(defaultValue || {});
            patch.removed.forEach(field => delete result[field]);
            Object.entries(patch.changes).forEach(([field, fieldPatch]) => {
                result[field] = applyPatch(result[field], fieldPatch);
            });
            return result;
        }
        if (patch.type === "collection") {
            const values = new Map((defaultValue || []).map(item => [item.id, clone(item)]));
            patch.deleted.forEach(id => values.delete(id));
            Object.entries(patch.changes).forEach(([id, itemPatch]) => {
                if (itemPatch.type === "added") values.set(id, clone(itemPatch.value));
                else values.set(id, applyPatch(values.get(id), itemPatch));
            });
            const defaultOrder = (defaultValue || []).map(item => item.id);
            const order = patch.order || defaultOrder;
            const result = order.filter(id => values.has(id)).map(id => values.get(id));
            values.forEach((value, id) => {
                if (!order.includes(id)) result.push(value);
            });
            return result;
        }
        throw new Error(`Unknown content patch type: ${patch.type}`);
    }

    const EDITS_KEY = "karma-data-edits";
    const BACKUP_KEY = "karma-data-backup";
    function save(defaults, content) {
        localStorage.setItem(EDITS_KEY, JSON.stringify(createPatch(defaults, content) || {
            type: "record", changes: {}, removed: []
        }));
        localStorage.removeItem("karma-data");
        localStorage.removeItem("karma-data-base");
    }

    function load(defaults, normalize = value => value, migrateLegacy = value => value) {
        const edits = localStorage.getItem(EDITS_KEY);
        if (edits !== null) {
            const content = normalize(applyPatch(defaults, JSON.parse(edits)));
            save(defaults, content);
            return content;
        }

        const legacyData = localStorage.getItem("karma-data");
        if (legacyData === null) return normalize(clone(defaults));

        const legacyBase = localStorage.getItem("karma-data-base");
        if (!localStorage.getItem(BACKUP_KEY)) {
            localStorage.setItem(BACKUP_KEY, JSON.stringify({ data: legacyData, base: legacyBase }));
        }
        const merged = mergeRecord(
            defaults,
            migrateLegacy(JSON.parse(legacyData)),
            legacyBase ? JSON.parse(legacyBase) : {}
        );
        const content = normalize(merged);
        save(defaults, content);
        return content;
    }

    window.KARMA_CONTENT_SYNC = {
        merge: (defaults, local, base) => mergeRecord(defaults, local || {}, base || {}),
        createPatch,
        applyPatch,
        load,
        save
    };
})();

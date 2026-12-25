import { ActionSchema } from '../schema/studio.schema.js';
import type { StudioAction } from '../types/studio.types.js';

function normalizeStudioAction(value: unknown): StudioAction {
    const stored = ActionSchema.parse(value);
    return {
        id: stored.id,
        label: stored.label,
        method: stored.method,
        path: stored.path,
        bodyFrom: stored.bodyFrom ?? null,
    };
}

function normalizeStudioActions(values: unknown[]): StudioAction[] {
    const actions: StudioAction[] = [];
    for (const value of values) {
        actions.push(normalizeStudioAction(value));
    }
    return actions;
}

export { normalizeStudioAction, normalizeStudioActions };

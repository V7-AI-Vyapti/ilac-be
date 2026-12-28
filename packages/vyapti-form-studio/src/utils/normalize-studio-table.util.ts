import {
    TableApiSchema,
    TableColumnSchema,
} from '../schema/studio.schema.js';
import type { StudioTableApi, StudioTableColumn } from '../types/studio.types.js';

function normalizeStudioTableApi(value: unknown): StudioTableApi {
    const stored = TableApiSchema.parse(value);
    return {
        method: stored.method,
        path: stored.path,
    };
}

function normalizeStudioTableColumns(values: unknown[]): StudioTableColumn[] {
    const columns: StudioTableColumn[] = [];
    for (const value of values) {
        const stored = TableColumnSchema.parse(value);
        columns.push({
            key: stored.key,
            label: stored.label,
        });
    }
    return columns;
}

export { normalizeStudioTableApi, normalizeStudioTableColumns };

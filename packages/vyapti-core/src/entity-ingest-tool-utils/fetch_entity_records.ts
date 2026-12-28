import type { DataSource } from 'typeorm';
import { entityRecordsToDictList } from './entity_records_to_dict_list.js';
import { getAllEntityRecords } from './get_all_entity_records.js';

const DEFAULT_FETCH_LIMIT = 100;
/** Queens PLUTO alone is ~325k lots; keep headroom for full lookup joins. */
const MAX_FETCH_LIMIT = 500_000;
const FILTER_FIELD_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;

function normalizeFetchLimit(limit: unknown): number {
    const numericLimit = Number(limit);
    if (!Number.isFinite(numericLimit) || numericLimit <= 0) {
        return DEFAULT_FETCH_LIMIT;
    }

    return Math.min(Math.trunc(numericLimit), MAX_FETCH_LIMIT);
}

function readFilterField(value: unknown): string | undefined {
    if (value === undefined || value === null) {
        return undefined;
    }

    const field = String(value).trim();
    if (field.length === 0) {
        return undefined;
    }

    if (!FILTER_FIELD_PATTERN.test(field)) {
        throw new Error(
            'fetch_entity_records filter_field must be a column name',
        );
    }

    return field;
}

export async function fetch_entity_records(args: {
    entity_name: string;
    dataSource: DataSource;
    limit?: number;
    filter_field?: string;
    filter_value?: unknown;
}): Promise<Record<string, unknown>[]> {
    const entityName = args.entity_name?.trim();
    if (!entityName) {
        throw new Error('fetch_entity_records requires entity_name');
    }

    if (!args.dataSource) {
        throw new Error('fetch_entity_records requires dataSource');
    }

    const filterField = readFilterField(args.filter_field);
    if (filterField && args.filter_value === undefined) {
        throw new Error(
            'fetch_entity_records requires filter_value when filter_field is set',
        );
    }

    const records = await getAllEntityRecords({
        entityName,
        dataSource: args.dataSource,
        limit: normalizeFetchLimit(args.limit),
        where: filterField ? { [filterField]: args.filter_value } : {},
    });

    return entityRecordsToDictList({ records });
}

import { Inject, Injectable } from '@nestjs/common';
import {
    STUDIO_ERROR_CODES,
    STUDIO_MESSAGES,
} from '../form-studio.constants.js';
import { STUDIO_PERSISTENCE_ADAPTER } from '../form-studio.tokens.js';
import type {
    CreateTableRequestDto,
    ListTablesQueryDto,
    UpdateTableRequestDto,
} from '../schema/studio.schema.js';
import type { FormStudioPersistenceAdapter } from '../types/persistence.types.js';
import type {
    StudioTable,
    StudioTableColumn,
} from '../types/studio.types.js';
import { assertKey, nowIso } from '../utils/assert-key.util.js';
import { throwStudioError } from '../utils/throw-studio-error.util.js';
import { StudioStore } from './studio-store.service.js';

@Injectable()
class TablesService {
    constructor(
        @Inject(STUDIO_PERSISTENCE_ADAPTER)
        private readonly persistence: FormStudioPersistenceAdapter,
        private readonly store: StudioStore,
    ) {}

    async list(query: ListTablesQueryDto) {
        return this.persistence.listTables({
            search: query.search?.trim() ? query.search.trim() : null,
            skip: (query.page - 1) * query.limit,
            take: query.limit,
            sortBy: query.sortBy,
            sortOrder: query.sortOrder,
        });
    }

    async create(args: {
        payload: CreateTableRequestDto;
        actorUserId: string;
    }): Promise<StudioTable> {
        const tableKey = assertKey(args.payload.tableKey);
        const existing = await this.persistence.findTable({ tableKey });
        if (existing) {
            throwStudioError({
                status: 'conflict',
                code: STUDIO_ERROR_CODES.DUPLICATE_KEY,
                message: STUDIO_MESSAGES.TABLE_KEY_EXISTS,
            });
        }
        return this.persistence.createTable({
            table: toTable({
                tableKey,
                payload: args.payload,
                actorUserId: args.actorUserId,
            }),
        });
    }

    async get(tableKey: string): Promise<StudioTable> {
        return this.store.fetchTableOrThrow(assertKey(tableKey));
    }

    async update(args: {
        tableKey: string;
        payload: UpdateTableRequestDto;
        actorUserId: string;
    }): Promise<StudioTable> {
        const table = await this.store.fetchTableOrThrow(assertKey(args.tableKey));
        table.title = args.payload.title.trim();
        table.description = args.payload.description ?? null;
        table.api = args.payload.api;
        table.columns = toColumns(args.payload.columns);
        assertUniqueColumnKeys(table.columns);
        table.updatedBy = args.actorUserId;
        table.updatedAt = nowIso();
        return this.persistence.saveTable({ table });
    }

    async remove(tableKey: string): Promise<void> {
        const key = assertKey(tableKey);
        await this.store.fetchTableOrThrow(key);
        await this.persistence.deleteTable({ tableKey: key });
    }
}

function toTable(args: {
    tableKey: string;
    payload: CreateTableRequestDto;
    actorUserId: string;
}): StudioTable {
    const columns = toColumns(args.payload.columns ?? []);
    assertUniqueColumnKeys(columns);
    return {
        tableKey: args.tableKey,
        title: args.payload.title.trim(),
        description: args.payload.description ?? null,
        api: args.payload.api,
        columns,
        updatedBy: args.actorUserId,
        updatedAt: nowIso(),
    };
}

function toColumns(
    columns: Array<{ key: string; label: string }>,
): StudioTableColumn[] {
    const next: StudioTableColumn[] = [];
    for (const column of columns) {
        next.push({
            key: assertKey(column.key),
            label: column.label.trim(),
        });
    }
    return next;
}

function assertUniqueColumnKeys(columns: StudioTableColumn[]): void {
    const seen = new Set<string>();
    for (const column of columns) {
        if (seen.has(column.key)) {
            throwStudioError({
                status: 'conflict',
                code: STUDIO_ERROR_CODES.DUPLICATE_KEY,
                message: STUDIO_MESSAGES.COLUMN_KEY_EXISTS,
            });
        }
        seen.add(column.key);
    }
}

export { TablesService };

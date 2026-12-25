import { STEP_STATUS } from '../form-studio.constants.js';
import {
    FormListItemSchema,
    FormResponseSchema,
    RuntimeFormResponseSchema,
    RuntimeTableResponseSchema,
    TableListItemSchema,
    TableResponseSchema,
    type FormListItem,
    type FormResponse,
    type RuntimeFormResponse,
    type RuntimeTableResponse,
    type TableListItem,
    type TableResponse,
} from '../schema/studio-response.schema.js';
import type {
    AnswerRow,
    ProgressRow,
    RuleEvaluation,
    StudioForm,
    StudioTable,
} from '../types/studio.types.js';
import { countActiveFields } from './count-active-fields.util.js';
import { runtimeFields } from './runtime-fields.util.js';

function toFormResponse(form: StudioForm): FormResponse {
    return FormResponseSchema.parse(form);
}

function toFormList(forms: StudioForm[]): FormListItem[] {
    const items: FormListItem[] = [];
    for (const form of forms) {
        items.push(
            FormListItemSchema.parse({
                formKey: form.formKey,
                title: form.title,
                status: form.status,
                version: form.version,
                fieldCount: countActiveFields(form),
            }),
        );
    }
    return items;
}

function toRuntimeFormResponse(args: {
    form: StudioForm;
    answers: AnswerRow[];
    progress: ProgressRow | null;
    evaluation: RuleEvaluation;
}): RuntimeFormResponse {
    return RuntimeFormResponseSchema.parse({
        formKey: args.form.formKey,
        title: args.form.title,
        description: args.form.description,
        version: args.form.version,
        fields: runtimeFields(args),
        groups: args.form.groups,
        rules: args.form.rules,
        actions: args.form.actions,
        stepStatus: args.progress?.status ?? STEP_STATUS.PENDING,
    });
}

function toTableResponse(table: StudioTable): TableResponse {
    return TableResponseSchema.parse(table);
}

function toTableList(tables: StudioTable[]): TableListItem[] {
    const items: TableListItem[] = [];
    for (const table of tables) {
        items.push(
            TableListItemSchema.parse({
                tableKey: table.tableKey,
                title: table.title,
                columnCount: table.columns.length,
            }),
        );
    }
    return items;
}

function toRuntimeTableResponse(table: StudioTable): RuntimeTableResponse {
    return RuntimeTableResponseSchema.parse({
        tableKey: table.tableKey,
        title: table.title,
        description: table.description,
        api: table.api,
        columns: table.columns,
    });
}

export {
    toFormList,
    toFormResponse,
    toRuntimeFormResponse,
    toRuntimeTableResponse,
    toTableList,
    toTableResponse,
};

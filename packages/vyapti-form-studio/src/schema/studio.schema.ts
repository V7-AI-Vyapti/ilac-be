import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import {
    ACTION_BODY_FROM,
    ACTION_HTTP_METHODS,
    FORM_STATUS,
    INPUT_TYPES,
    RULE_ACTIONS,
    RULE_OPERATORS,
    STUDIO_LIMITS,
    STUDIO_LIST_DEFAULTS,
    TABLE_API_METHODS,
} from '../form-studio.constants.js';

const FieldOptionSchema = z.object({
    value: z.string(),
    label: z.string(),
});

const FieldValidationSchema = z.object({
    min: z.number().optional(),
    max: z.number().optional(),
    minLength: z.number().int().optional(),
    maxLength: z.number().int().optional(),
    pattern: z.string().optional(),
    message: z.string().optional(),
});

const UiHintsSchema = z
    .object({
        validation: FieldValidationSchema.optional(),
    })
    .catchall(z.json());

const CreateFormSchema = z.object({
    formKey: z.string().trim().min(1).max(STUDIO_LIMITS.KEY),
    title: z.string().trim().min(1).max(STUDIO_LIMITS.TITLE),
    description: z.string().nullable().optional(),
});

const UpdateFormSchema = z.object({
    title: z.string().trim().min(1).max(STUDIO_LIMITS.TITLE),
    description: z.string().nullable().optional(),
});

const SaveFieldSchema = z.object({
    fieldKey: z.string().trim().min(1).max(STUDIO_LIMITS.KEY),
    label: z.string().trim().min(1).max(STUDIO_LIMITS.LABEL),
    inputType: z.enum(INPUT_TYPES),
    required: z.boolean().optional(),
    help: z.string().nullable().optional(),
    placeholder: z
        .string()
        .trim()
        .max(STUDIO_LIMITS.PLACEHOLDER)
        .nullable()
        .optional(),
    options: z.array(FieldOptionSchema).optional(),
    uiHints: UiHintsSchema.optional(),
    sortOrder: z.number().int().optional(),
}).strict();

const StoredStudioFieldSchema = z
    .object({
        fieldKey: z.string().trim().min(1).max(STUDIO_LIMITS.KEY),
        label: z.string().trim().min(1).max(STUDIO_LIMITS.LABEL),
        inputType: z.enum(INPUT_TYPES),
        required: z.boolean().optional(),
        help: z.string().nullable().optional(),
        placeholder: z
            .string()
            .trim()
            .max(STUDIO_LIMITS.PLACEHOLDER)
            .nullable()
            .optional(),
        options: z.array(FieldOptionSchema).optional(),
        validation: FieldValidationSchema.optional(),
        uiHints: UiHintsSchema.optional(),
        sortOrder: z.number().int().optional(),
        active: z.boolean().optional(),
    })
    .passthrough();

const StudioFieldPersistSchema = z.object({
    fieldKey: z.string().trim().min(1).max(STUDIO_LIMITS.KEY),
    label: z.string().trim().min(1).max(STUDIO_LIMITS.LABEL),
    inputType: z.enum(INPUT_TYPES),
    required: z.boolean(),
    help: z.string().nullable(),
    placeholder: z.string().max(STUDIO_LIMITS.PLACEHOLDER).nullable(),
    options: z.array(FieldOptionSchema),
    uiHints: UiHintsSchema,
    sortOrder: z.number().int(),
    active: z.boolean(),
});

const ReorderFieldsSchema = z.object({
    fieldKeys: z.array(z.string()),
});

const GroupSchema = z.object({
    id: z.string(),
    name: z.string(),
    fieldKeys: z.array(z.string()),
});

const ReplaceGroupsSchema = z.object({
    groups: z.array(GroupSchema),
});

const RuleSchema = z.object({
    id: z.string(),
    title: z.string().nullable().optional(),
    whenFieldKey: z.string(),
    operator: z.enum(RULE_OPERATORS),
    whenValue: z.union([z.string(), z.array(z.string()), z.null()]).optional(),
    action: z.enum(RULE_ACTIONS),
    targetFieldKey: z.string(),
    sortOrder: z.number().int().optional(),
});

const ReplaceRulesSchema = z.object({
    rules: z.array(RuleSchema),
});

const ActionSchema = z.object({
    id: z.string().trim().min(1).max(STUDIO_LIMITS.KEY),
    label: z.string().trim().min(1).max(STUDIO_LIMITS.LABEL),
    method: z.enum(ACTION_HTTP_METHODS),
    path: z.string().trim().min(1).max(STUDIO_LIMITS.PATH).startsWith('/'),
    bodyFrom: z.enum(ACTION_BODY_FROM).nullable().optional(),
});

const ReplaceActionsSchema = z.object({
    actions: z.array(ActionSchema),
});

const TableApiSchema = z.object({
    method: z.enum(TABLE_API_METHODS),
    path: z.string().trim().min(1).max(STUDIO_LIMITS.PATH).startsWith('/'),
});

const TableColumnSchema = z.object({
    key: z.string().trim().min(1).max(STUDIO_LIMITS.KEY),
    label: z.string().trim().min(1).max(STUDIO_LIMITS.LABEL),
});

const TablePayloadSchema = z.object({
    title: z.string().trim().min(1).max(STUDIO_LIMITS.TITLE),
    description: z.string().nullable().optional(),
    api: TableApiSchema,
    columns: z.array(TableColumnSchema),
});

const CreateTableSchema = TablePayloadSchema.extend({
    tableKey: z.string().trim().min(1).max(STUDIO_LIMITS.KEY),
});

const UpdateTableSchema = TablePayloadSchema;

const TableKeyParamsSchema = z.object({
    tableKey: z.string(),
});

const ListTablesQuerySchema = z.object({
    page: z.coerce.number().int().positive().default(STUDIO_LIST_DEFAULTS.PAGE),
    limit: z.coerce
        .number()
        .int()
        .positive()
        .max(STUDIO_LIST_DEFAULTS.MAX_LIMIT)
        .default(STUDIO_LIST_DEFAULTS.LIMIT),
    search: z.string().optional(),
    sortBy: z.enum(['tableKey', 'title']).default('tableKey'),
    sortOrder: z.enum(['ASC', 'DESC']).default('ASC'),
});

const AnswerItemSchema = z.object({
    fieldKey: z.string(),
    value: z.unknown(),
});

const SaveAnswersSchema = z.object({
    answers: z.array(AnswerItemSchema),
    strict: z.boolean().optional(),
});

const SubmitFormSchema = z.object({
    answers: z.array(AnswerItemSchema).optional(),
});

const FormKeyParamsSchema = z.object({
    formKey: z.string(),
});

const FieldParamsSchema = z.object({
    formKey: z.string(),
    fieldKey: z.string(),
});

const RuleParamsSchema = z.object({
    formKey: z.string(),
    ruleId: z.string(),
});

const ListFormsQuerySchema = z.object({
    page: z.coerce.number().int().positive().default(STUDIO_LIST_DEFAULTS.PAGE),
    limit: z.coerce
        .number()
        .int()
        .positive()
        .max(STUDIO_LIST_DEFAULTS.MAX_LIMIT)
        .default(STUDIO_LIST_DEFAULTS.LIMIT),
    search: z.string().optional(),
    status: z.enum([FORM_STATUS.DRAFT, FORM_STATUS.PUBLISHED, FORM_STATUS.ARCHIVED]).optional(),
    sortBy: z.enum(['formKey', 'title', 'status', 'version']).default('formKey'),
    sortOrder: z.enum(['ASC', 'DESC']).default('ASC'),
});

class CreateFormRequestDto extends createZodDto(CreateFormSchema) {}
class UpdateFormRequestDto extends createZodDto(UpdateFormSchema) {}
class SaveFieldRequestDto extends createZodDto(SaveFieldSchema) {}
class ReorderFieldsRequestDto extends createZodDto(ReorderFieldsSchema) {}
class ReplaceGroupsRequestDto extends createZodDto(ReplaceGroupsSchema) {}
class ReplaceRulesRequestDto extends createZodDto(ReplaceRulesSchema) {}
class ReplaceActionsRequestDto extends createZodDto(ReplaceActionsSchema) {}
class SaveAnswersRequestDto extends createZodDto(SaveAnswersSchema) {}
class SubmitFormRequestDto extends createZodDto(SubmitFormSchema) {}
class FormKeyParamsDto extends createZodDto(FormKeyParamsSchema) {}
class FieldParamsDto extends createZodDto(FieldParamsSchema) {}
class RuleParamsDto extends createZodDto(RuleParamsSchema) {}
class ListFormsQueryDto extends createZodDto(ListFormsQuerySchema) {}
class CreateTableRequestDto extends createZodDto(CreateTableSchema) {}
class UpdateTableRequestDto extends createZodDto(UpdateTableSchema) {}
class TableKeyParamsDto extends createZodDto(TableKeyParamsSchema) {}
class ListTablesQueryDto extends createZodDto(ListTablesQuerySchema) {}

export {
    ActionSchema,
    CreateFormRequestDto,
    CreateTableRequestDto,
    FieldOptionSchema,
    FieldParamsDto,
    FieldValidationSchema,
    FormKeyParamsDto,
    GroupSchema,
    ListFormsQueryDto,
    ListTablesQueryDto,
    ReorderFieldsRequestDto,
    ReplaceActionsRequestDto,
    ReplaceGroupsRequestDto,
    ReplaceRulesRequestDto,
    RuleParamsDto,
    SaveAnswersRequestDto,
    SaveFieldRequestDto,
    StoredStudioFieldSchema,
    StudioFieldPersistSchema,
    SubmitFormRequestDto,
    TableApiSchema,
    TableColumnSchema,
    TableKeyParamsDto,
    UiHintsSchema,
    UpdateFormRequestDto,
    UpdateTableRequestDto,
};

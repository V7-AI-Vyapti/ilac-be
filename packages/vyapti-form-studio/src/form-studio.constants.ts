const API_METHOD_TYPES = {
    GET: 'get',
    POST: 'post',
    PUT: 'put',
    DELETE: 'delete',
} as const;

const HTTP_STATUS_CODES = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    NOT_FOUND: 404,
    CONFLICT: 409,
} as const;

const STUDIO_TAGS = ['Form Studio'];

const FORM_STATUS = {
    DRAFT: 'draft',
    PUBLISHED: 'published',
    ARCHIVED: 'archived',
} as const;

const STEP_STATUS = {
    PENDING: 'pending',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
} as const;

const INPUT_TYPES = [
    'text',
    'textarea',
    'number',
    'date',
    'yes_no',
    'dropdown',
    'checkbox',
] as const;

const RULE_ACTIONS = [
    'show',
    'hide',
    'require',
    'optional',
    'skip',
] as const;

const RULE_OPERATORS = [
    'equals',
    'not_equals',
    'empty',
    'not_empty',
    'in',
] as const;

const ACTION_HTTP_METHODS = [
    'GET',
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
] as const;

const ACTION_BODY_FROM = ['fields'] as const;

const TABLE_API_METHODS = ['GET'] as const;

const STUDIO_ERROR_CODES = {
    NOT_FOUND: 'NOT_FOUND',
    NOT_PUBLISHED: 'NOT_PUBLISHED',
    DUPLICATE_KEY: 'DUPLICATE_KEY',
    DUPLICATE_ACTION_ID: 'DUPLICATE_ACTION_ID',
    VALUE_REQUIRED: 'VALUE_REQUIRED',
    FORM_VALIDATION_FAILED: 'FORM_VALIDATION_FAILED',
    PUBLISH_REQUIRES_FIELD: 'PUBLISH_REQUIRES_FIELD',
    RULE_TARGET_MISSING: 'RULE_TARGET_MISSING',
    FORM_ARCHIVED: 'FORM_ARCHIVED',
} as const;

const STUDIO_MESSAGES = {
    UNAUTHORIZED: 'Authentication required',
    ACCESS_DENIED: 'Resource not found',
    FORMS_FETCHED: 'Forms fetched',
    FORM_FETCHED: 'Form fetched',
    FORM_CREATED: 'Form created',
    FORM_UPDATED: 'Form updated',
    FORM_PUBLISHED: 'Form published',
    FORM_ARCHIVED: 'Form archived',
    FORM_DELETED: 'Form deleted',
    FIELD_SAVED: 'Field saved',
    FIELD_REMOVED: 'Field removed',
    FIELDS_REORDERED: 'Fields reordered',
    GROUPS_SAVED: 'Groups saved',
    ACTIONS_SAVED: 'Actions saved',
    RULES_SAVED: 'Rules saved',
    RULE_REMOVED: 'Rule removed',
    RUNTIME_FORM_FETCHED: 'Published form fetched',
    ANSWERS_SAVED: 'Answers saved',
    FORM_SUBMITTED: 'Form submitted',
    FORM_NOT_FOUND: 'Form not found',
    FIELD_NOT_FOUND: 'Field not found',
    RULE_NOT_FOUND: 'Rule not found',
    FORM_KEY_EXISTS: 'Form key already exists',
    FIELD_KEY_EXISTS: 'Field key already exists',
    ACTION_ID_EXISTS: 'Action id already exists on this form',
    VALUE_REQUIRED: 'A required value is missing or invalid',
    PUBLISH_REQUIRES_FIELD: 'Publish requires at least one active field',
    RULE_TARGET_MISSING: 'Rule refers to a field that is not on this form',
    FORM_VALIDATION_FAILED: 'Validation failed',
    NOT_PUBLISHED: 'Form is not published',
    FORM_ARCHIVED_LOCKED: 'Archived forms cannot be edited',
    TABLES_FETCHED: 'Tables fetched',
    TABLE_FETCHED: 'Table fetched',
    TABLE_CREATED: 'Table created',
    TABLE_UPDATED: 'Table updated',
    TABLE_DELETED: 'Table deleted',
    RUNTIME_TABLE_FETCHED: 'Table fetched',
    TABLE_NOT_FOUND: 'Table not found',
    TABLE_KEY_EXISTS: 'Table key already exists',
    COLUMN_KEY_EXISTS: 'Column key already exists on this table',
} as const;

const STUDIO_LIST_DEFAULTS = {
    PAGE: 1,
    LIMIT: 20,
    MAX_LIMIT: 100,
    SORT_BY: 'formKey',
    SORT_ORDER: 'ASC',
} as const;

const STUDIO_LIMITS = {
    KEY: 80,
    TITLE: 200,
    LABEL: 200,
    PLACEHOLDER: 200,
    PATH: 400,
} as const;

export {
    ACTION_BODY_FROM,
    ACTION_HTTP_METHODS,
    API_METHOD_TYPES,
    FORM_STATUS,
    HTTP_STATUS_CODES,
    INPUT_TYPES,
    RULE_ACTIONS,
    RULE_OPERATORS,
    STEP_STATUS,
    STUDIO_ERROR_CODES,
    STUDIO_LIMITS,
    STUDIO_LIST_DEFAULTS,
    STUDIO_MESSAGES,
    STUDIO_TAGS,
    TABLE_API_METHODS,
};

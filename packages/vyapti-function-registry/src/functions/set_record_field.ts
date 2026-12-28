import type { FunctionDefinition } from '@vyapti/core/function-library';

export const setRecordFieldDefinition = {
    function_name: 'set_record_field',
    function_description: 'Write one field onto a single record and return it.',
    is_async: true,
    function_attributes: [
        {
            attribute_name: 'record',
            attribute_data_type: 'object',
            order: 1,
        },
        {
            attribute_name: 'field',
            attribute_data_type: 'string',
            order: 2,
            default_quote_render: true,
        },
        {
            attribute_name: 'value',
            attribute_data_type: 'object',
            order: 3,
        },
    ],
    function_returns: [
        {
            attribute_name: 'record',
            attribute_data_type: 'object',
            order: 1,
        },
    ],
} satisfies FunctionDefinition;

export function set_record_field(args: {
    record: unknown;
    field: string;
    value: unknown;
}): Record<string, unknown> {
    const record = readRecord(args.record);
    if (!record) {
        throw new Error('set_record_field requires record');
    }

    const field = args.field?.trim() ?? '';
    if (!field) {
        throw new Error('set_record_field requires field');
    }

    return {
        ...record,
        [field]: args.value,
    };
}

export function executeSetRecordField(
    args: Record<string, unknown>,
): Record<string, unknown> {
    return set_record_field({
        record: args.record,
        field: String(args.field ?? ''),
        value: args.value,
    });
}

function readRecord(value: unknown): Record<string, unknown> | null {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
        return null;
    }

    return value as Record<string, unknown>;
}

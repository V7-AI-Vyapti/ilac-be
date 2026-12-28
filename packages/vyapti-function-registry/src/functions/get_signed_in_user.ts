import { getSignedInUser } from '@vyapti/core/request-context';
import type { FunctionDefinition } from '@vyapti/core/function-library';

export const getSignedInUserDefinition = {
    function_name: 'get_signed_in_user',
    function_description:
        'Return the signed-in user id and email from the current request.',
    is_async: false,
    function_attributes: [],
    function_returns: [
        {
            attribute_name: 'user',
            attribute_data_type: 'object',
            order: 1,
        },
    ],
} satisfies FunctionDefinition;

export function get_signed_in_user(
    _args: Record<string, unknown> = {},
): { id: string; email: string } {
    const signedIn = getSignedInUser();
    const id = signedIn?.id?.trim() ?? '';
    const email = signedIn?.email?.trim() ?? '';

    if (!id || !email) {
        throw new Error('Authentication required');
    }

    return { id, email };
}

export function executeGetSignedInUser(
    args: Record<string, unknown> = {},
): { id: string; email: string } {
    return get_signed_in_user(args);
}

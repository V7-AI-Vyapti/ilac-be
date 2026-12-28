import { Controller, Inject, Injectable, Query } from '@nestjs/common';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';
import { DataSource } from 'typeorm';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import {
    get_signed_in_user,
    fetch_entity_records,
} from '@vyapti/function-registry';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const ListEmployerJobsQuerySchema = z.object({
    limit: z.coerce.number().optional(),
});

export class ListEmployerJobsQueryDto extends createZodDto(
    ListEmployerJobsQuerySchema,
) {}

type RunListEmployerJobsServiceArgs = {
    query: ListEmployerJobsQueryDto;
};

@Injectable()
export class ListEmployerJobsService {
    constructor(
        @Inject(DataSource)
        private readonly dataSource: DataSource,
    ) {}

    async execute(args: RunListEmployerJobsServiceArgs): Promise<unknown> {
        const requestPayload = {
            ...args.query,
        };

        // generated tool_details chain
        let user = get_signed_in_user({});
        let records = await fetch_entity_records({
            entity_name: 'employer_demand',
            dataSource: this.dataSource,
            limit: requestPayload.limit,
            filter_field: 'employer',
            filter_value: user.email,
        });
        return records;
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class ListEmployerJobsController {
    constructor(private readonly service: ListEmployerJobsService) {}

    @RequirePermission('list_employer_jobs', 'view')
    @buildEndpoint({
        method: API_METHOD_TYPES.GET,
        path: '/employer-jobs',
        tags: ['Api Builder'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'Jobs listed',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async runListEmployerJobs(
        @Query() query: ListEmployerJobsQueryDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.execute({ query });
        return apiSuccess(data, {
            message: 'Jobs listed',
        });
    }
}

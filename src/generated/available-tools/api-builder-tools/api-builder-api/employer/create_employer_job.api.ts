import { Body, Controller, Inject, Injectable, Query } from '@nestjs/common';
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
    set_record_field,
    upsert_entity_records,
} from '@vyapti/function-registry';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreateEmployerJobQuerySchema = z.object({});

export class CreateEmployerJobQueryDto extends createZodDto(
    CreateEmployerJobQuerySchema,
) {}

export const CreateEmployerJobBodySchema = z.object({
    trade: z.string(),
    wage: z.string(),
});

export class CreateEmployerJobBodyDto extends createZodDto(
    CreateEmployerJobBodySchema,
) {}

type RunCreateEmployerJobServiceArgs = {
    query: CreateEmployerJobQueryDto;
    body: CreateEmployerJobBodyDto;
};

@Injectable()
export class CreateEmployerJobService {
    constructor(
        @Inject(DataSource)
        private readonly dataSource: DataSource,
    ) {}

    async execute(args: RunCreateEmployerJobServiceArgs): Promise<unknown> {
        const requestPayload = {
            ...args.query,
            ...args.body,
        };

        // generated tool_details chain
        let user = get_signed_in_user({});
        let record = await set_record_field({
            record: requestPayload,
            field: 'employer',
            value: user.email,
        });
        let written_count = await upsert_entity_records({
            entity_name: 'employer_demand',
            dataSource: this.dataSource,
            records: record,
            conflict_fields: [],
            row_mapping: [],
        });
        return written_count;
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class CreateEmployerJobController {
    constructor(private readonly service: CreateEmployerJobService) {}

    @RequirePermission('create_employer_job', 'create')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/employer-jobs',
        tags: ['Api Builder'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'Job created',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async runCreateEmployerJob(
        @Query() query: CreateEmployerJobQueryDto,
        @Body() body: CreateEmployerJobBodyDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.execute({ query, body });
        return apiSuccess(data, {
            message: 'Job created',
        });
    }
}

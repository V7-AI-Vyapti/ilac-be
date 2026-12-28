import { Body, Controller, Param, Query, Req, UseGuards } from '@nestjs/common';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    buildPaginationMeta,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { STUDIO_ROUTE_PATHS } from '../form-studio.config.js';
import {
    API_METHOD_TYPES,
    HTTP_STATUS_CODES,
    STUDIO_MESSAGES,
    STUDIO_TAGS,
} from '../form-studio.constants.js';
import { ConfigureStudioGuard } from '../guards/configure-studio.guard.js';
import {
    CreateTableRequestDto,
    ListTablesQueryDto,
    TableKeyParamsDto,
    UpdateTableRequestDto,
} from '../schema/studio.schema.js';
import { TablesService } from '../services/tables.service.js';
import type { StudioRequest } from '../types/studio.types.js';
import {
    toTableList,
    toTableResponse,
} from '../utils/form-response.util.js';
import { readSessionUser } from '../utils/read-session-user.util.js';

@Controller()
@UseGuards(ConfigureStudioGuard)
class TablesController {
    constructor(private readonly tables: TablesService) {}

    @buildEndpoint({
        method: API_METHOD_TYPES.GET,
        path: STUDIO_ROUTE_PATHS.TABLES,
        tags: STUDIO_TAGS,
        responses: {
            [HTTP_STATUS_CODES.OK]: STUDIO_MESSAGES.TABLES_FETCHED,
            [HTTP_STATUS_CODES.UNAUTHORIZED]: STUDIO_MESSAGES.UNAUTHORIZED,
        },
    })
    async list(
        @Query() query: ListTablesQueryDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const result = await this.tables.list(query);
        return apiSuccess(toTableList(result.rows), {
            message: STUDIO_MESSAGES.TABLES_FETCHED,
            meta: buildPaginationMeta(query.page, query.limit, result.total),
        });
    }

    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: STUDIO_ROUTE_PATHS.TABLES,
        tags: STUDIO_TAGS,
        responses: {
            [HTTP_STATUS_CODES.CREATED]: STUDIO_MESSAGES.TABLE_CREATED,
            [HTTP_STATUS_CODES.CONFLICT]: STUDIO_MESSAGES.TABLE_KEY_EXISTS,
        },
    })
    async create(
        @Req() request: StudioRequest,
        @Body() payload: CreateTableRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const user = readSessionUser(request);
        const table = await this.tables.create({
            payload,
            actorUserId: user.id,
        });
        return apiSuccess(toTableResponse(table), {
            message: STUDIO_MESSAGES.TABLE_CREATED,
        });
    }

    @buildEndpoint({
        method: API_METHOD_TYPES.GET,
        path: STUDIO_ROUTE_PATHS.TABLE_BY_KEY,
        tags: STUDIO_TAGS,
        responses: {
            [HTTP_STATUS_CODES.OK]: STUDIO_MESSAGES.TABLE_FETCHED,
            [HTTP_STATUS_CODES.NOT_FOUND]: STUDIO_MESSAGES.TABLE_NOT_FOUND,
        },
    })
    async get(
        @Param() params: TableKeyParamsDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const table = await this.tables.get(params.tableKey);
        return apiSuccess(toTableResponse(table), {
            message: STUDIO_MESSAGES.TABLE_FETCHED,
        });
    }

    @buildEndpoint({
        method: API_METHOD_TYPES.PUT,
        path: STUDIO_ROUTE_PATHS.TABLE_BY_KEY,
        tags: STUDIO_TAGS,
        responses: {
            [HTTP_STATUS_CODES.OK]: STUDIO_MESSAGES.TABLE_UPDATED,
            [HTTP_STATUS_CODES.CONFLICT]: STUDIO_MESSAGES.COLUMN_KEY_EXISTS,
        },
    })
    async update(
        @Req() request: StudioRequest,
        @Param() params: TableKeyParamsDto,
        @Body() payload: UpdateTableRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const user = readSessionUser(request);
        const table = await this.tables.update({
            tableKey: params.tableKey,
            payload,
            actorUserId: user.id,
        });
        return apiSuccess(toTableResponse(table), {
            message: STUDIO_MESSAGES.TABLE_UPDATED,
        });
    }

    @buildEndpoint({
        method: API_METHOD_TYPES.DELETE,
        path: STUDIO_ROUTE_PATHS.TABLE_BY_KEY,
        tags: STUDIO_TAGS,
        responses: {
            [HTTP_STATUS_CODES.OK]: STUDIO_MESSAGES.TABLE_DELETED,
            [HTTP_STATUS_CODES.NOT_FOUND]: STUDIO_MESSAGES.TABLE_NOT_FOUND,
        },
    })
    async remove(
        @Param() params: TableKeyParamsDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        await this.tables.remove(params.tableKey);
        return apiSuccess({ deleted: true }, {
            message: STUDIO_MESSAGES.TABLE_DELETED,
        });
    }
}

export { TablesController };

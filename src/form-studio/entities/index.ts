import { buildEntitySchema } from '@vyapti/core';
import { FormStudioAnswer } from './form-studio-answer.entity';
import { FormStudioDefinition } from './form-studio-definition.entity';
import { FormStudioProgress } from './form-studio-progress.entity';
import { FormStudioTable } from './form-studio-table.entity';

const entitySchemas = [
    buildEntitySchema(FormStudioDefinition),
    buildEntitySchema(FormStudioAnswer),
    buildEntitySchema(FormStudioProgress),
    buildEntitySchema(FormStudioTable),
];

export {
    FormStudioAnswer,
    FormStudioDefinition,
    FormStudioProgress,
    FormStudioTable,
    entitySchemas,
};

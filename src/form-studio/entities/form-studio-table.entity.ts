import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';

class FormStudioTable extends CustomTypeormEntityBase {
    static tableName = 'form_studio_table';
    static uniques = [['table_key']];
    form_studio_table_id = CustomTypeormFields.AutoPK({
        db_column: 'form_studio_table_id',
    });
    table_key = CustomTypeormFields.CharacterString({
        db_column: 'table_key',
        null: false,
        blank: false,
        max_length: 80,
    });
    title = CustomTypeormFields.CharacterString({
        db_column: 'title',
        null: false,
        blank: false,
        max_length: 200,
    });
    description = CustomTypeormFields.Text({
        db_column: 'description',
        null: true,
        blank: true,
    });
    api = CustomTypeormFields.JSON({
        db_column: 'api',
        null: false,
        blank: false,
    });
    columns = CustomTypeormFields.JSON({
        db_column: 'columns',
        null: false,
        blank: false,
        default: [],
    });
    updated_by = CustomTypeormFields.CharacterString({
        db_column: 'updated_by',
        null: true,
        blank: true,
        max_length: 64,
    });
    updated_at = CustomTypeormFields.CharacterString({
        db_column: 'updated_at',
        null: false,
        blank: false,
        max_length: 64,
    });
}

export { FormStudioTable };

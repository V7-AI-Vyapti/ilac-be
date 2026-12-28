import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class JobMela extends CustomTypeormEntityBase {
    static tableName = 'job_mela';
    job_mela_id = CustomTypeormFields.AutoPK({ db_column: 'job_mela_id' });
    name = CustomTypeormFields.Text({ db_column: 'name' });
    place = CustomTypeormFields.Text({ db_column: 'place' });
    address = CustomTypeormFields.Text({ db_column: 'address' });
    mela_date = CustomTypeormFields.Text({ db_column: 'mela_date' });
    district = CustomTypeormFields.Text({ db_column: 'district' });
    lat = CustomTypeormFields.Decimal({ db_column: 'lat' });
    lng = CustomTypeormFields.Decimal({ db_column: 'lng' });
    employer_count = CustomTypeormFields.Integer({
        db_column: 'employer_count',
    });
}

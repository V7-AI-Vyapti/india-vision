import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Assessment extends CustomTypeormEntityBase {
    static tableName = 'assessment';
    assessment_id = CustomTypeormFields.AutoPK({ db_column: 'assessment_id' });
    assessment_date = CustomTypeormFields.Integer({
        db_column: 'assessment_date',
    });
    method = CustomTypeormFields.CharacterString({ db_column: 'method' });
    status = CustomTypeormFields.CharacterString({ db_column: 'status' });
    batch_id = CustomTypeormFields.FK({
        model_name: 'batch',
        db_column: 'batch_id',
    });
    assessment_agency_id = CustomTypeormFields.FK({
        model_name: 'organisation',
        db_column: 'assessment_agency_id',
    });
    created_at = CustomTypeormFields.Integer({ db_column: 'created_at' });
    updated_at = CustomTypeormFields.Integer({ db_column: 'updated_at' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}

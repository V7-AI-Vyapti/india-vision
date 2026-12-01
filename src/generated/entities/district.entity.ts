import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class District extends CustomTypeormEntityBase {
    static tableName = 'district';
    district_id = CustomTypeormFields.AutoPK({ db_column: 'district_id' });
    district_name = CustomTypeormFields.CharacterString({
        db_column: 'district_name',
    });
    is_active = CustomTypeormFields.Boolean({ db_column: 'is_active' });
    state_id = CustomTypeormFields.FK({
        model_name: 'state',
        db_column: 'state_id',
    });
    created_at = CustomTypeormFields.Integer({ db_column: 'created_at' });
    updated_at = CustomTypeormFields.Integer({ db_column: 'updated_at' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}

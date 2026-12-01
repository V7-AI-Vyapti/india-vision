import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Staff extends CustomTypeormEntityBase {
    static tableName = 'staff';
    staff_id = CustomTypeormFields.AutoPK({ db_column: 'staff_id' });
    full_name = CustomTypeormFields.CharacterString({ db_column: 'full_name' });
    mobile = CustomTypeormFields.CharacterString({ db_column: 'mobile' });
    email = CustomTypeormFields.CharacterString({ db_column: 'email' });
    base_role = CustomTypeormFields.CharacterString({ db_column: 'base_role' });
    home_district_id = CustomTypeormFields.FK({
        model_name: 'district',
        db_column: 'home_district_id',
    });
    created_at = CustomTypeormFields.Integer({ db_column: 'created_at' });
    updated_at = CustomTypeormFields.Integer({ db_column: 'updated_at' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}

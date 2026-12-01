import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Organisation extends CustomTypeormEntityBase {
    static tableName = 'organisation';
    organisation_id = CustomTypeormFields.AutoPK({
        db_column: 'organisation_id',
    });
    legal_name = CustomTypeormFields.CharacterString({
        db_column: 'legal_name',
    });
    organisation_type = CustomTypeormFields.CharacterString({
        db_column: 'organisation_type',
    });
    is_authorised_to_train = CustomTypeormFields.Boolean({
        db_column: 'is_authorised_to_train',
    });
    status = CustomTypeormFields.CharacterString({ db_column: 'status' });
    created_at = CustomTypeormFields.Integer({ db_column: 'created_at' });
    updated_at = CustomTypeormFields.Integer({ db_column: 'updated_at' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}

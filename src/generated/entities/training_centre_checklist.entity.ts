import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class TrainingCentreChecklist extends CustomTypeormEntityBase {
    static tableName = 'training_centre_checklist';
    training_centre_checklist_id = CustomTypeormFields.AutoPK({
        db_column: 'training_centre_checklist_id',
    });
    item_name = CustomTypeormFields.CharacterString({ db_column: 'item_name' });
    is_available = CustomTypeormFields.Boolean({ db_column: 'is_available' });
    verified = CustomTypeormFields.Boolean({ db_column: 'verified' });
    training_centre_id = CustomTypeormFields.FK({
        model_name: 'training_centre',
        db_column: 'training_centre_id',
    });
    created_at = CustomTypeormFields.Integer({ db_column: 'created_at' });
    updated_at = CustomTypeormFields.Integer({ db_column: 'updated_at' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}

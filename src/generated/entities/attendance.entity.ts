import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Attendance extends CustomTypeormEntityBase {
    static tableName = 'attendance';
    attendance_id = CustomTypeormFields.AutoPK({ db_column: 'attendance_id' });
    status = CustomTypeormFields.CharacterString({ db_column: 'status' });
    method = CustomTypeormFields.CharacterString({ db_column: 'method' });
    photo_url = CustomTypeormFields.Text({ db_column: 'photo_url' });
    training_day_id = CustomTypeormFields.FK({
        model_name: 'training_day',
        db_column: 'training_day_id',
    });
    trainee_id = CustomTypeormFields.FK({
        model_name: 'trainee',
        db_column: 'trainee_id',
    });
    created_at = CustomTypeormFields.Integer({ db_column: 'created_at' });
    updated_at = CustomTypeormFields.Integer({ db_column: 'updated_at' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}

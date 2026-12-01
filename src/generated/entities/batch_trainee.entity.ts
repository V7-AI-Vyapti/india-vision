import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class BatchTrainee extends CustomTypeormEntityBase {
    static tableName = 'batch_trainee';
    batch_trainee_id = CustomTypeormFields.AutoPK({
        db_column: 'batch_trainee_id',
    });
    attendance_pct = CustomTypeormFields.Decimal({
        db_column: 'attendance_pct',
    });
    batch_id = CustomTypeormFields.FK({
        model_name: 'batch',
        db_column: 'batch_id',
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

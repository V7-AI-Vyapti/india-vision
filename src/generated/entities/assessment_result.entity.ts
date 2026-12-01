import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class AssessmentResult extends CustomTypeormEntityBase {
    static tableName = 'assessment_result';
    assessment_result_id = CustomTypeormFields.AutoPK({
        db_column: 'assessment_result_id',
    });
    result = CustomTypeormFields.CharacterString({ db_column: 'result' });
    score = CustomTypeormFields.Decimal({ db_column: 'score' });
    cert_status = CustomTypeormFields.CharacterString({
        db_column: 'cert_status',
    });
    assessment_id = CustomTypeormFields.FK({
        model_name: 'assessment',
        db_column: 'assessment_id',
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

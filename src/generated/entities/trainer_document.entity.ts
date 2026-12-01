import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class TrainerDocument extends CustomTypeormEntityBase {
    static tableName = 'trainer_document';
    trainer_document_id = CustomTypeormFields.AutoPK({
        db_column: 'trainer_document_id',
    });
    doc_type = CustomTypeormFields.CharacterString({ db_column: 'doc_type' });
    file_url = CustomTypeormFields.Text({ db_column: 'file_url' });
    trainer_id = CustomTypeormFields.FK({
        model_name: 'trainer',
        db_column: 'trainer_id',
    });
    created_at = CustomTypeormFields.Integer({ db_column: 'created_at' });
    updated_at = CustomTypeormFields.Integer({ db_column: 'updated_at' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}

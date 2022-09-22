// LINT_TAG E79600D561B8B073DB4348B00361756BCD22CF1EF3F9D5DBED9A21E29B467860
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class GetOperationRecordResponseDTO extends BaseDTO {
    private GOperation operationCodeRecord;
    private boolean success;

    public GOperation getOperationCodeRecord() {
        return operationCodeRecord;
    }

    public void setOperationCodeRecord(GOperation operationCodeRecord) {
        this.operationCodeRecord = operationCodeRecord;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }
}

// LINT_TAG F18C86AEDB1E3B807759F6F2B50EFA58FDCF9322F8556C9706996BF9C9B8B857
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

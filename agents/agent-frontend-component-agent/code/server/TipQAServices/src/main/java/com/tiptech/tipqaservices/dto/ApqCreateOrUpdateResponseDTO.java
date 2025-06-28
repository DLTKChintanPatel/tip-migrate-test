// LINT_TAG E0B53A7976D080C75139C891EC9554BD6C6BB64B05A0628EDCA8A5E23BC417B7
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ApqCreateOrUpdateResponseDTO extends BaseDTO {
    private AdvProductQualityResponseDTO apqData;
    private boolean validationFailed;
    private ApqListResultDTO apqListRow;
    private boolean approvalOrLoginIdRequired;

    public boolean isValidationFailed() {
        return validationFailed;
    }

    public void setValidationFailed(boolean validationFailed) {
        this.validationFailed = validationFailed;
    }

    public ApqListResultDTO getApqListRow() {
        return apqListRow;
    }

    public void setApqListRow(ApqListResultDTO apqListRow) {
        this.apqListRow = apqListRow;
    }

    public AdvProductQualityResponseDTO getApqData() {
        return apqData;
    }

    public void setApqData(AdvProductQualityResponseDTO apqData) {
        this.apqData = apqData;
    }

    public boolean isApprovalOrLoginIdRequired() {
        return approvalOrLoginIdRequired;
    }

    public void setApprovalOrLoginIdRequired(boolean approvalOrLoginIdRequired) {
        this.approvalOrLoginIdRequired = approvalOrLoginIdRequired;
    }
}

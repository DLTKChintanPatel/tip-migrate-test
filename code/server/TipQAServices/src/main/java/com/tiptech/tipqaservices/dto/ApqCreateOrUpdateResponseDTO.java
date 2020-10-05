// LINT_TAG FA0A3BE97F6D43940E18E1C824B47BDD164283A6A7669A1CAA9F89A33A6055CB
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

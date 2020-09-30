// LINT_TAG 896AB18820D946FD69ADF20A412A4B833033833D352839725F6CA131DFBAF0C4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ApqCreateOrUpdateResponseDTO extends BaseDTO {
    private AdvProductQualityResponseDTO apqData;
    private boolean validationFailed;
    private ApqListResultDTO apqListRow;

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
}

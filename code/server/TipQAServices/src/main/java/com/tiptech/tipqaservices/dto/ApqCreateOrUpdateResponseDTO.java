// LINT_TAG 80E906263440F2A2196C809561DE7CFECFA8DFB9146AB319F0E6879F277FDCC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ApqCreateOrUpdateResponseDTO extends BaseDTO {
    private ApqRecord apqRecord;
    private boolean validationFailed;

    public ApqRecord getApqRecord() {
        return apqRecord;
    }

    public void setApqRecord(ApqRecord apqRecord) {
        this.apqRecord = apqRecord;
    }

    public boolean isValidationFailed() {
        return validationFailed;
    }

    public void setValidationFailed(boolean validationFailed) {
        this.validationFailed = validationFailed;
    }
}

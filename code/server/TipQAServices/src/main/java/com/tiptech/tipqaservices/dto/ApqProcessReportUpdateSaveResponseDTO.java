// LINT_TAG C1D8C2D7C0B5A8046599AC7E250384E1F601FAEC4C3E96DEC69438F3BB6A0312
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ApqProcessReportUpdateSaveResponseDTO extends BaseDTO {
    private  ApqProcessReport apqProcessReportRecord;

    public ApqProcessReport getApqProcessReportRecord() {
        return apqProcessReportRecord;
    }

    public void setApqProcessReportRecord(ApqProcessReport apqProcessReportRecord) {
        this.apqProcessReportRecord = apqProcessReportRecord;
    }
}

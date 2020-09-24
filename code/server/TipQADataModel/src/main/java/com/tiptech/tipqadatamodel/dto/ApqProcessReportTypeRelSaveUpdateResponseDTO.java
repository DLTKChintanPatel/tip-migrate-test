// LINT_TAG 587343DEDAD2902BB44775424A506B4206BC0440E39CF0BA2DF68B6727593274
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;

public class ApqProcessReportTypeRelSaveUpdateResponseDTO extends BaseDTO {
    private ApqTypeRptTypeRel apqTypeReportTypeRelRecord;

    public ApqTypeRptTypeRel getApqTypeReportTypeRelRecord() {
        return apqTypeReportTypeRelRecord;
    }

    public void setApqTypeReportTypeRelRecord(ApqTypeRptTypeRel apqTypeReportTypeRelRecord) {
        this.apqTypeReportTypeRelRecord = apqTypeReportTypeRelRecord;
    }
}

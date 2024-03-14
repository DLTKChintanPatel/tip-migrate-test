// LINT_TAG 932DCE1ED80D709D12F9193F9D508DB2A2C2755EA124B5BC2C4EADD10CCCCB43
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeTypeRptTypeRel;

public class FmeProcessReportTypeRelSaveUpdateResponseDTO extends BaseDTO {
    private FmeTypeRptTypeRel fmeTypeReportTypeRelRecord;

    public FmeTypeRptTypeRel getFmeTypeReportTypeRelRecord() {
        return fmeTypeReportTypeRelRecord;
    }

    public void setFmeTypeReportTypeRelRecord(FmeTypeRptTypeRel fmeTypeReportTypeRelRecord) {
        this.fmeTypeReportTypeRelRecord = fmeTypeReportTypeRelRecord;
    }
}

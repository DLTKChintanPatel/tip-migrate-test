// LINT_TAG F194225C6BE826CE814AC86C11507365CE79302465FA5F8C30F0B42F3F3AFB0B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CmTypeReportTypeRelUpdateSaveResponseDTO extends BaseDTO {
    private CmTypeRptTypeRel cmTypeReportTypeRelRecord;

    public CmTypeRptTypeRel getCmTypeReportTypeRelRecord() {
        return cmTypeReportTypeRelRecord;
    }

    public void setCmTypeReportTypeRelRecord(CmTypeRptTypeRel cmTypeReportTypeRelRecord) {
        this.cmTypeReportTypeRelRecord = cmTypeReportTypeRelRecord;
    }
}

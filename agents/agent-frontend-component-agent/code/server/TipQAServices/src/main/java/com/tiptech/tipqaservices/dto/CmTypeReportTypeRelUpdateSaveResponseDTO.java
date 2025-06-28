// LINT_TAG 1F0A11A76BA4C3A95FC4E42E1827138CAC1527785730D1115AD5C5F00BEC250C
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

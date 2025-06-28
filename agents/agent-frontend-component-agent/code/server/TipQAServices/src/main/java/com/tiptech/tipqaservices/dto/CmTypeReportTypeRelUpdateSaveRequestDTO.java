// LINT_TAG 124BC24AA0BAB0D851B2120B9C3DD982920B1A1ECB865D16E1D0044350827D6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmTypeReportTypeRelUpdateSaveRequestDTO extends BaseRequestDTO {
    private CmTypeRptTypeRel cmTypeReportTypeRelRecord;

    public CmTypeRptTypeRel getCmTypeReportTypeRelRecord() {
        return cmTypeReportTypeRelRecord;
    }

    public void setCmTypeReportTypeRelRecord(CmTypeRptTypeRel cmTypeReportTypeRelRecord) {
        this.cmTypeReportTypeRelRecord = cmTypeReportTypeRelRecord;
    }
}

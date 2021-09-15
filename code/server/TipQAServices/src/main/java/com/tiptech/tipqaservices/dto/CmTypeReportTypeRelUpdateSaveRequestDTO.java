// LINT_TAG BD951EE10F0A99D211BF4BF17D836AF997A239E14C2E7F53A6D44289C0085E25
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

// LINT_TAG 83D5FC294A50E46AC50A34185047FC1AA91FB3CDC806258EA92D2B988A345881
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeProcessReport;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class FmeProcessReportUpdateSaveResponseDTO extends BaseDTO {
    private  FmeProcessReport fmeProcessReportRecord;

    public FmeProcessReport getFmeProcessReportRecord() {
        return fmeProcessReportRecord;
    }

    public void setFmeProcessReportRecord(FmeProcessReport fmeProcessReportRecord) {
        this.fmeProcessReportRecord = fmeProcessReportRecord;
    }
}

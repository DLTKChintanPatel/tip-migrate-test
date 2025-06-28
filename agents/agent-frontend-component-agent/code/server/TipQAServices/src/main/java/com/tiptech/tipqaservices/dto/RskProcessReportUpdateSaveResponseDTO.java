// LINT_TAG C1D8C2D7C0B5A8046599AC7E250384E1F601FAEC4C3E96DEC69438F3BB6A0312
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskProcessReport;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class RskProcessReportUpdateSaveResponseDTO extends BaseDTO {
    private RskProcessReport rskProcessReportRecord;

    public RskProcessReport getRskProcessReportRecord() {
        return rskProcessReportRecord;
    }

    public void setRskProcessReportRecord(RskProcessReport rskProcessReportRecord) {
        this.rskProcessReportRecord = rskProcessReportRecord;
    }
}

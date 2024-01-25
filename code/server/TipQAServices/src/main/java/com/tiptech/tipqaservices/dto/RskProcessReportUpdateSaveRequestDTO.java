// LINT_TAG B56E7B4C26FD07FDB0548E7BFEA93ECF04BD5F57874AF98AFBB98F98C17FFDAE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.RskProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class RskProcessReportUpdateSaveRequestDTO extends BaseRequestDTO {

    private RskProcessReportFullDTO rskProcessReportRecord;
    private boolean isNew;

    public RskProcessReportFullDTO getRskProcessReportRecord() {
        return rskProcessReportRecord;
    }

    public void setRskProcessReportRecord(RskProcessReportFullDTO rskProcessReportRecord) {
        this.rskProcessReportRecord = rskProcessReportRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isNew() {
        return isNew;
    }

    public void setNew(boolean aNew) {
        isNew = aNew;
    }
}

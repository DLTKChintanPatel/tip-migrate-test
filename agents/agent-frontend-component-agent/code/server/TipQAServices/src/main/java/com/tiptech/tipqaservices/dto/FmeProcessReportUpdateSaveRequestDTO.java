// LINT_TAG 786639FBC445DDA7726B374C1579E82208F834D6C4089EC56044598AD0939AED
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FmeProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class FmeProcessReportUpdateSaveRequestDTO extends BaseRequestDTO {

    private FmeProcessReportFullDTO fmeProcessReportRecord;
    private boolean isNew;

    public FmeProcessReportFullDTO getFmeProcessReportRecord() {
        return fmeProcessReportRecord;
    }

    public void setFmeProcessReportRecord(FmeProcessReportFullDTO fmeProcessReportRecord) {
        this.fmeProcessReportRecord = fmeProcessReportRecord;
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

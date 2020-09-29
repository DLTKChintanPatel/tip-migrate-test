// LINT_TAG B56E7B4C26FD07FDB0548E7BFEA93ECF04BD5F57874AF98AFBB98F98C17FFDAE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class ApqProcessReportUpdateSaveRequestDTO extends BaseRequestDTO {

    private ApqProcessReportFullDTO apqProcessReportRecord;
    private boolean isNew;

    public ApqProcessReportFullDTO getApqProcessReportRecord() {
        return apqProcessReportRecord;
    }

    public void setApqProcessReportRecord(ApqProcessReportFullDTO apqProcessReportRecord) {
        this.apqProcessReportRecord = apqProcessReportRecord;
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

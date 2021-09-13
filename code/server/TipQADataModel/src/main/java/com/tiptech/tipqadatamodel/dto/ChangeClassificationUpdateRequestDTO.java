// LINT_TAG E6D3ACECC250B1EDE8E275711C393C010831A3479E73865812F4424E08E9633B

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeClassification;

public class ChangeClassificationUpdateRequestDTO extends BaseRequestDTO{
    private CmChangeClassification changeClassificationRecord;
    private boolean isNew;

    public CmChangeClassification getChangeClassificationRecord() {
        return changeClassificationRecord;
    }

    public void setChangeClassificationRecord(CmChangeClassification changeClassificationRecord) {
        this.changeClassificationRecord = changeClassificationRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}

// LINT_TAG 944A05D13EF641B1DEF075129444E3698515CF63596A8B788B61DB84A30D0294

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeClassification;

public class ChangeClassificationUpdateRequestDTO extends BaseRequestDTO{
    private CmChangeClassification changeClassificationRecord;
    private boolean isNew;
    private boolean isReactivating;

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

    public boolean isIsReactivating() { return isReactivating;}

    public void setIsReactivating(boolean reactivating) { isReactivating = reactivating;}
}

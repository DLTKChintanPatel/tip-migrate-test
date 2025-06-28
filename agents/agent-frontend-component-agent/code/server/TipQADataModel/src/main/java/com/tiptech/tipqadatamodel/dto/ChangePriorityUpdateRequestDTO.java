// LINT_TAG 50C84FFEA369FB94819DD35F3D73225FE90661F390BCC328257588D0E214AE28

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangePriority;

public class ChangePriorityUpdateRequestDTO extends BaseRequestDTO{
    private CmChangePriority changePriorityRecord;
    private boolean isNew;
    private boolean isReactivating;

    public CmChangePriority getChangePriorityRecord() {
        return changePriorityRecord;
    }

    public void setChangePriorityRecord(CmChangePriority changePriorityRecord) {
        this.changePriorityRecord = changePriorityRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean aNew) {
        this.isNew = aNew;
    }

    public boolean isIsReactivating() { return isReactivating;}

    public void setIsReactivating(boolean reactivating) { isReactivating = reactivating;}
}

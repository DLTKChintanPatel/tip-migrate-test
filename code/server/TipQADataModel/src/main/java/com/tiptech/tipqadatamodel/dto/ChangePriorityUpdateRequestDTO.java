// LINT_TAG 1D8B9CAA12B4331C8699E88A3280122FCE6CB7D53BEFD548F809541E36D0BC0

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangePriority;

public class ChangePriorityUpdateRequestDTO extends BaseRequestDTO{
    private CmChangePriority changePriorityRecord;
    private boolean isNew;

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
}

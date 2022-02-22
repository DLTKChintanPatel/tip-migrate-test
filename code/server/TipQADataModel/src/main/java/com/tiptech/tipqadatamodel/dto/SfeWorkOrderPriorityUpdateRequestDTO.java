// LINT_TAG 5057C80B54B23728005CDD03158F0F12CEBDC58C6622ED419EFD0CA600CF238A
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeWorkOrderPriority;

public class SfeWorkOrderPriorityUpdateRequestDTO {
     private SfeWorkOrderPriority sfeWorkOrderPriority;
     private boolean newRecord;
     private boolean reactivating;

    public SfeWorkOrderPriority getSfeWorkOrderPriority() {
        return sfeWorkOrderPriority;
    }

    public void setSfeWorkOrderPriority(SfeWorkOrderPriority sfeWorkOrderPriority) {
        this.sfeWorkOrderPriority = sfeWorkOrderPriority;
    }

    public boolean isNewRecord() {
        return newRecord;
    }

    public void setNewRecord(boolean newRecord) {
        this.newRecord = newRecord;
    }

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }
}

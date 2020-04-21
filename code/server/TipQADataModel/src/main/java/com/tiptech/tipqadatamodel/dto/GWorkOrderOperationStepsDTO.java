// LINT_TAG D1D9F98924D1F2F500656816BBA0A83E41A05DCCA736BC9E611C2BABD0FFF0E3
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;

public class GWorkOrderOperationStepsDTO extends GWorkOrderOperationSteps {
    //
    // non entity info for display
    private boolean added;
    private long insertEvent;

    public GWorkOrderOperationStepsDTO() {
    }

    public boolean isAdded() {
        return added;
    }

    public void setAdded(boolean added) {
        this.added = added;
    }

    public long getInsertEvent() {
        return insertEvent;
    }

    public void setInsertEvent(long insertEvent) {
        this.insertEvent = insertEvent;
    }
}

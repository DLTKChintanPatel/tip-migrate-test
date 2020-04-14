// LINT_TAG 1225AEF54D6AEFD74366E254A69F5840FF1732CD70E034D717F2EF3C4AFF4F2E
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;

public class GWorkOrderOperationStepsDTO extends GWorkOrderOperationSteps {
    //
    // non entity info for display
    private boolean added;

    public GWorkOrderOperationStepsDTO() {
    }

    public boolean isAdded() {
        return added;
    }

    public void setAdded(boolean added) {
        this.added = added;
    }
}

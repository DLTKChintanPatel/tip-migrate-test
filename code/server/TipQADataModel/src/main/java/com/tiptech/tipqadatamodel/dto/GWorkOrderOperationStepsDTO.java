// LINT_TAG 107C6B4965B9D199D33C74F57D0CF7679463A8426E8CE28641DD7923594102E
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

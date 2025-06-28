// LINT_TAG FB921BFE9141C61D654948E458E1E28309DEAD8E7F12FE722876F92BE20437E1
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;

import java.util.Comparator;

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

    public static Comparator<GWorkOrderOperationStepsDTO> opStepComparatorByStepSubStepAndChangeEvent = (workOrderOperationStep1, workOrderOperationStep2) -> Comparator.comparingLong(GWorkOrderOperationStepsDTO::getStepOrder)
            .thenComparingLong(GWorkOrderOperationStepsDTO::getStepOrderSub)
            .thenComparingLong(GWorkOrderOperationStepsDTO::getChangeEventNum)
            .compare(workOrderOperationStep1, workOrderOperationStep2);
}

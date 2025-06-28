// LINT_TAG C3001EA6AF54BD0BFA37782F2664DFCCE42DD6BC957574660F30360966CDAAAC
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ActionItemHistoryRequestDTO extends BaseRequestDTO {
    private long actionItemNumber;

    public long getActionItemNumber() {
        return actionItemNumber;
    }

    public void setActionItemNumber(long actionItemNumber) {
        this.actionItemNumber = actionItemNumber;
    }
}

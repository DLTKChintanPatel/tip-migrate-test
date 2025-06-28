// LINT_TAG 9D919D1675AEC1B39D0E4AC52464108A63A6A47D67C2139A1428FE38022FE152
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ActionItemHistoryResponseDTO extends BaseDTO {
    private List<ActionItem> actionItemHistory;

    public List<ActionItem> getActionItemHistory() {
        return actionItemHistory;
    }

    public void setActionItemHistory(List<ActionItem> actionItemHistory) {
        this.actionItemHistory = actionItemHistory;
    }
}

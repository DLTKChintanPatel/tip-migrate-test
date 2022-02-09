// LINT_TAG 9D919D1675AEC1B39D0E4AC52464108A63A6A47D67C2139A1428FE38022FE152
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

public class ActionItemHistoryResponseDTO extends BaseDTO {
    private List<ActionItem> actionItemHistory;

    public List<ActionItem> getActionItemHistory() {
        return actionItemHistory;
    }

    public void setActionItemHistory(List<ActionItem> actionItemHistory) throws SQLException {
        this.actionItemHistory = new ArrayList<>();
        for (ActionItem actionItem : actionItemHistory) {
            if (!isNull(actionItem.getSummary())) {
                actionItem.setSummaryText(actionItem.getSummary().getSubString(1, (int) actionItem.getSummary().length()));
            }
            ActionItem copiedActionItem = new ActionItem();
            PropertyHelper.copyProperties(actionItem, copiedActionItem);
            copiedActionItem.setSummary(null);
            this.actionItemHistory.add(copiedActionItem);
        }

    }
}

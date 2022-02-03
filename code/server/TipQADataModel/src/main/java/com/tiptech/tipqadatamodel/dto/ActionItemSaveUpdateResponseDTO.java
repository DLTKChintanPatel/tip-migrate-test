// LINT_TAG 78F3DB3A4D00B3A30279ED67B29C33188F7FAE43D8004284E71D5D9F1C7600E6
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ActionItem;
import com.tiptech.tipqadatamodel.util.PropertyHelper;

public class ActionItemSaveUpdateResponseDTO extends BaseDTO {
    private ActionItem actionItem;

    public ActionItem getActionItem() {
        return actionItem;
    }

    public void setActionItem(ActionItem actionItem) {
        ActionItem copiedActionItem = new ActionItem();
        PropertyHelper.copyProperties(actionItem, copiedActionItem);
        this.actionItem = copiedActionItem;
        this.actionItem.setSummary(null);
    }
}

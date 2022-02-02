// LINT_TAG C4D2B5933FADD80503CC4F124C498E35FCF7F1AC3D936ED39C63BA4B3715E81
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ActionItem;

public class ActionItemSaveUpdateResponseDTO extends BaseDTO {
    private ActionItem actionItem;

    public ActionItem getActionItem() {
        return actionItem;
    }

    public void setActionItem(ActionItem actionItem) {
        this.actionItem = actionItem;
    }
}

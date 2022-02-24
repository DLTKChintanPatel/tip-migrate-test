// LINT_TAG 4E39A2CD4B2C3A44D59A46C258C62F20E7C728FB2023C6E882F355C3C1C0C350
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

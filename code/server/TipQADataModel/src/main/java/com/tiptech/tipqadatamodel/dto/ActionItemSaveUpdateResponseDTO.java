// LINT_TAG FE615E7ADC656E1EDE2B4231F7D2EB223AB5C0FDACFD00DEA546CBD686DAC32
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

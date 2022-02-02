// LINT_TAG 7A54458DE5CA086C3498D905F10E25D2D909353B0E374EBA827AD0A5969726C4
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ActionItem;

public class ActionItemSaveUpdateRequestDTO extends BaseRequestDTO {
    private ActionItem actionItem;
    private boolean actionItemUpdated;
    private boolean resolutionUpdated;

    public ActionItem getActionItem() {
        return actionItem;
    }

    public void setActionItem(ActionItem actionItem) {
        this.actionItem = actionItem;
    }

    public boolean getActionItemUpdated() {
        return actionItemUpdated;
    }

    public void setActionItemUpdated(boolean actionItemUpdated) {
        this.actionItemUpdated = actionItemUpdated;
    }

    public boolean getResolutionUpdated() {
        return resolutionUpdated;
    }

    public void setResolutionUpdated(boolean resolutionUpdated) {
        this.resolutionUpdated = resolutionUpdated;
    }
}

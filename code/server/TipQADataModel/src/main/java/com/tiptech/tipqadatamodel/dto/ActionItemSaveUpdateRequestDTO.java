// LINT_TAG 74F7CE5D8EDBB170108D5F7EED400AA0268DFF2DF9D395268ABE4EE780151E64
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ActionItem;

public class ActionItemSaveUpdateRequestDTO extends BaseRequestDTO {
    private ActionItem actionItem;
    private boolean actionItemUpdated;
    private boolean resolutionUpdated;
    private boolean actionItemReassigned;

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

    public boolean getActionItemReassigned() {
        return actionItemReassigned;
    }

    public void setActionItemReassigned(boolean actionItemReassigned) {
       this.actionItemReassigned = actionItemReassigned;
    }
}

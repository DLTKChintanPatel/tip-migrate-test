// LINT_TAG A70EB14184C9E8BCCAE23B75ADA6D01A822679CF1073AC1BD0A6E6FA541053EE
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

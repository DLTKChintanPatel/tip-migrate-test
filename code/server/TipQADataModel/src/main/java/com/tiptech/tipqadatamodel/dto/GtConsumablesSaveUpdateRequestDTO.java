// LINT_TAG D471FFFE7DFD6E259DCA8B5820EC0D511814C1021F5AFB24F0F07D2E9751FF5C
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtConsumables;

public class GtConsumablesSaveUpdateRequestDTO extends BaseRequestDTO {
    private GtConsumables consumableItem;
    private boolean commentsUpdated;
    private String comments;

    public GtConsumables getConsumableItem() {
        return consumableItem;
    }

    public void setConsumableItem(GtConsumables consumableItem) {
        this.consumableItem = consumableItem;
    }

    public boolean isCommentsUpdated() {
        return commentsUpdated;
    }

    public void setCommentsUpdated(boolean commentsUpdated) {
        this.commentsUpdated = commentsUpdated;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }
}

// LINT_TAG C74B039179FB649D04F0573E57DE0FDA875CA6D1E98587B72CF9FA1C15F66C1F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtInventory;

public class GtInventorySaveUpdateRequestDTO extends BaseRequestDTO {
    private GtInventory consumableInventory;
    private boolean commentsUpdated;
    private String comments;

    public GtInventory getConsumableInventory() {
        return consumableInventory;
    }

    public void setConsumableInventory(GtInventory consumableInventory) {
        this.consumableInventory = consumableInventory;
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

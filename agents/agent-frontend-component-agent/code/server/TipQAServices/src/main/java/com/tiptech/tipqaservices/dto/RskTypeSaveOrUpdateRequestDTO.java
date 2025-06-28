// LINT_TAG 566CE33337E89D57D37D4F41F04CC905EF27AA2F936B0B2B7BF0F9DC6EC08D70
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskTypeSaveOrUpdateRequestDTO extends BaseRequestDTO {
    private RskType rskType;
    private String comments;
    private boolean isNew;
    private boolean isCommentsUpdated;
    private Boolean useHistory;

    public RskType getRskType() {
        return rskType;
    }

    public void setRskType(RskType rskType) {
        this.rskType = rskType;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isIsCommentsUpdated() {
        return this.isCommentsUpdated;
    }

    public void setIsCommentsUpdated(boolean isCommentsUpdated) {
        this.isCommentsUpdated = isCommentsUpdated;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public Boolean getUseHistory() {
        return useHistory;
    }

    public void setUseHistory(Boolean useHistory) {
        this.useHistory = useHistory;
    }
}

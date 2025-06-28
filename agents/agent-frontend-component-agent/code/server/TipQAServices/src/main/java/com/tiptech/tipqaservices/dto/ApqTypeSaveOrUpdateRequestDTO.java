// LINT_TAG 9E6AD030193B312D55E296842F43A4D03F40289C9610F421DA6B348FCE930691
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqTypeSaveOrUpdateRequestDTO extends BaseRequestDTO {
    private ApqType apqType;
    private String comments;
    private boolean isNew;
    private boolean isCommentsUpdated;
    private Boolean useHistory;

    public ApqType getApqType() {
        return apqType;
    }

    public void setApqType(ApqType apqType) {
        this.apqType = apqType;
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

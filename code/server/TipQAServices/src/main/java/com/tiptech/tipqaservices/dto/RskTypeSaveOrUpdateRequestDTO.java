// LINT_TAG 17EED60D347F5E197513104A7F9494107DDB4393ABAC06B6ABF514CCC7A3EE8D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskTypeSaveOrUpdateRequestDTO extends BaseRequestDTO {
    private RskType rskType;
    private String comments;
    private boolean isNew;
    private boolean isCommentsUpdated;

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
}

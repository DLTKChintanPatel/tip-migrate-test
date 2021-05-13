// LINT_TAG EEC3FB406DF63C19FF07045C2DDBD1911D6DC5E897135B7C11CDB8788C663341
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeTypeSaveOrUpdateRequestDTO extends BaseRequestDTO {
    private FmeType fmeType;
    private String comments;
    private boolean isNew;
    private boolean isCommentsUpdated;

    public FmeType getFmeType() {
        return fmeType;
    }

    public void setFmeType(FmeType fmeType) {
        this.fmeType = fmeType;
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

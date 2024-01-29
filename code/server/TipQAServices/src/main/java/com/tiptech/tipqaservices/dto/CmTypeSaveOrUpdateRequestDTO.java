// LINT_TAG 6C58A6E02C99E0DDC8C515A5AE39546ADF3BFFF08EE043B1967E7AE3D4DAF5CE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmTypeSaveOrUpdateRequestDTO extends BaseRequestDTO {
    private CmType cmType;
    private boolean newRecord;
    private Boolean useHistory;
    private Boolean isCommentsUpdated;
    private String comments;

    public CmType getCmType() {
        return cmType;
    }

    public void setCmType(CmType cmType) {
        this.cmType = cmType;
    }

    public boolean isNewRecord() {
        return newRecord;
    }

    public void setNewRecord(boolean newRecord) {
        this.newRecord = newRecord;
    }

    public Boolean getUseHistory() {
        return useHistory;
    }

    public void setUseHistory(Boolean useHistory) {
        this.useHistory = useHistory;
    }

    public Boolean isIsCommentsUpdated() {
        return isCommentsUpdated;
    }

    public void setIsCommentsUpdated(Boolean commentsUpdated) {
        isCommentsUpdated = commentsUpdated;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }
}

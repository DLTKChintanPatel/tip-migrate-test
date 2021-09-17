// LINT_TAG E1706E9167819FE1D2D8142218D38AB389D8F7B7AAF3313EF36D14E0523BF9FF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmCreateOrUpdateRequestDTO extends BaseRequestDTO {
    private CmRecord cmRecord;
    private boolean isCreating;
    private boolean isUpdating;
    private boolean isDeleting;
    private boolean userAcceptedAllWarnings;
    private String conditions;
    private String screenName;
    // memo text fields
    private String processingCommentText;
    private String changeDescCommentText;
    private String reasonForChangeCommentText;

    public CmRecord getCmRecord() {
        return cmRecord;
    }

    public void setCmRecord(CmRecord cmRecord) {
        this.cmRecord = cmRecord;
    }

    public boolean isIsCreating() {
        return isCreating;
    }

    public void setIsCreating(boolean creating) {
        isCreating = creating;
    }

    public boolean isIsUpdating() {
        return isUpdating;
    }

    public void setIsUpdating(boolean updating) {
        isUpdating = updating;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean deleting) {
        isDeleting = deleting;
    }

    public boolean isUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public String getConditions() {
        return conditions;
    }

    public void setConditions(String conditions) {
        this.conditions = conditions;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getProcessingCommentText() {
        return processingCommentText;
    }

    public void setProcessingCommentText(String processingCommentText) {
        this.processingCommentText = processingCommentText;
    }

    public String getChangeDescCommentText() {
        return changeDescCommentText;
    }

    public void setChangeDescCommentText(String changeDescCommentText) {
        this.changeDescCommentText = changeDescCommentText;
    }

    public String getReasonForChangeCommentText() {
        return reasonForChangeCommentText;
    }

    public void setReasonForChangeCommentText(String reasonForChangeCommentText) {
        this.reasonForChangeCommentText = reasonForChangeCommentText;
    }
}

// LINT_TAG 67E158E130C68891E9835C403463AB503865658E89787D58E5B4776199E77A1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskCreateOrUpdateRequestDTO extends BaseRequestDTO {
    private RskRecord rskRecord;
    private boolean isCreating;
    private boolean isUpdating;
    private boolean isDeleting;
    private boolean userAcceptedAllWarnings;
    private String conditions;
    private String screenName;
    // memo text fields
    private String processingCommentText;
    private String riskAssessmentCommentText;
    private String closureCommentText;

    public RskRecord getRskRecord() {
        return rskRecord;
    }

    public void setRskRecord(RskRecord rskRecord) {
        this.rskRecord = rskRecord;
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

    public String getRiskAssessmentCommentText() {
        return riskAssessmentCommentText;
    }

    public void setRiskAssessmentCommentText(String riskAssessmentCommentText) {
        this.riskAssessmentCommentText = riskAssessmentCommentText;
    }

    public String getClosureCommentText() {
        return closureCommentText;
    }

    public void setClosureCommentText(String closureCommentText) {
        this.closureCommentText = closureCommentText;
    }
}

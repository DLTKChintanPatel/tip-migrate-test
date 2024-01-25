// LINT_TAG C282AFA8F5343D1287A78C827F7049C2EBF8A7EFA55E9BF0355AC162B7197594
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeCreateOrUpdateRequestDTO extends BaseRequestDTO {
    private FmeRecord fmeRecord;
    private boolean isCreating;
    private boolean isUpdating;
    private boolean isDeleting;
    private boolean userAcceptedAllWarnings;
    private String conditions;
    private String screenName;
    // memo text fields
    private String processingCommentText;
//    private String riskAssessmentCommentText;
    private String closureCommentText;

    public FmeRecord getFmeRecord() {
        return fmeRecord;
    }

    public void setFmeRecord(FmeRecord fmeRecord) {
        this.fmeRecord = fmeRecord;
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

    public String getProcessingCommentText() {
        return processingCommentText;
    }

    public void setProcessingCommentText(String processingCommentText) {
        this.processingCommentText = processingCommentText;
    }

//    public String getRiskAssessmentCommentText() {
//        return riskAssessmentCommentText;
//    }
//
//    public void setRiskAssessmentCommentText(String riskAssessmentCommentText) {
//        this.riskAssessmentCommentText = riskAssessmentCommentText;
//    }

    public String getClosureCommentText() {
        return closureCommentText;
    }

    public void setClosureCommentText(String closureCommentText) {
        this.closureCommentText = closureCommentText;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }
}

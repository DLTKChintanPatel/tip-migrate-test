// LINT_TAG EE7BEC4B6A4B59A03C0738D6B2708F0F668854E1933C53B8979B018B2163E289
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqCreateOrUpdateRequestDTO extends BaseRequestDTO {
    private ApqRecord apqRecord;
    private boolean isCreating;
    private boolean isUpdating;
    private boolean isDeleting;
    private boolean userAcceptedAllWarnings;

    public ApqRecord getApqRecord() {
        return apqRecord;
    }

    public void setApqRecord(ApqRecord apqRecord) {
        this.apqRecord = apqRecord;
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
}

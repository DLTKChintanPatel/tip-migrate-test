// LINT_TAG 97294B1ACFB3A501B54B2C81253CF5B5B8E16BE8BAF09D7095D42892DDA7865C
package com.tiptech.tipqadatamodel.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GPlanningApprovalTypeListRequestDTO extends BaseRequestDTO {
    private String approvalType;
    private String description;
    private String approvalGroup;
    private String requireCompleteCm;
    private boolean active;

    public String getApprovalType() {
        return approvalType;
    }

    public void setApprovalType(String approvalType) {
        this.approvalType = approvalType;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getRequireCompleteCm() {
        return requireCompleteCm;
    }

    public void setRequireCompleteCm(String requireCompleteCm) {
        this.requireCompleteCm = requireCompleteCm;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}

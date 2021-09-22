// LINT_TAG 70F1D805F3279D18B492978E197CAC9410BE37729C1E90AD24210A9C8C303E7A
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

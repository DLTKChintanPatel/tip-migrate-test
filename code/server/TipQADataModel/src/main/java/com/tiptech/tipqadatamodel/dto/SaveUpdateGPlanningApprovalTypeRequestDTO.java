// LINT_TAG 93B67600848081D6596364D157BE44DE32C5E96F9F1E0F7625B269D02A1D78F0

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GPlanningApprovalType;

public class SaveUpdateGPlanningApprovalTypeRequestDTO extends BaseRequestDTO{
    private GPlanningApprovalType approvalType;
    private boolean isNew;

    public GPlanningApprovalType getApprovalType() {
        return approvalType;
    }

    public void setApprovalType(GPlanningApprovalType approvalType) {
        this.approvalType = approvalType;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean aNew) {
        isNew = aNew;
    }
}

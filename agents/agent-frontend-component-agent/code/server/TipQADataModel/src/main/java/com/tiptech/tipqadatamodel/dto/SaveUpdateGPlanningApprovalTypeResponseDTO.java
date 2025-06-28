// LINT_TAG 85275B96B6A21B23888DFC9FC98B83560D0359EF3B722200779009E879E0715

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GPlanningApprovalType;


public class SaveUpdateGPlanningApprovalTypeResponseDTO extends BaseDTO{
    private GPlanningApprovalType gPlanningApprovalType;

    public GPlanningApprovalType getGPlanningApprovalType() {
        return gPlanningApprovalType;
    }

    public void setGPlanningApprovalType(GPlanningApprovalType gPlanningApprovalType) {
        this.gPlanningApprovalType = gPlanningApprovalType;
    }
}

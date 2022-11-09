// LINT_TAG 80AA4F4F1C5C25409C03CD69A881E5297412D22D8AEF59E621FD3FDEC821EDBF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.ArrayList;
import java.util.List;

public class WorkOrderTravellerValidationResponseDTO extends BaseDTO {
    private List<String> approvedWorkOrderList;
    private String commaSeparatedUnApprovedWorkOrderList;
    private String planApprovalStatus;
    
    public WorkOrderTravellerValidationResponseDTO() {
        this.approvedWorkOrderList = new ArrayList<String>();
    }

    public List<String> getApprovedWorkOrderList() {
        return approvedWorkOrderList;
    }

    public void setApprovedWorkOrderList(List<String> approvedWorkOrderList) {
        this.approvedWorkOrderList = approvedWorkOrderList;
    }

    public String getCommaSeparatedUnApprovedWorkOrderList() {
        return commaSeparatedUnApprovedWorkOrderList;
    }

    public void setCommaSeparatedUnApprovedWorkOrderList(String commaSeparatedUnApprovedWorkOrderList) {
        this.commaSeparatedUnApprovedWorkOrderList = commaSeparatedUnApprovedWorkOrderList;
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }
}


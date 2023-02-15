// LINT_TAG A1CF2962427505627B917E98F59A84385B473F4F3D8706D014154ABED3A6F346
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


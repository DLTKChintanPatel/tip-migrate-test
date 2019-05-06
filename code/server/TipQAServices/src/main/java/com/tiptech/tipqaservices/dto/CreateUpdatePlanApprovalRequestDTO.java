// LINT_TAG DC778FD53F40FFA6347BD726AFBF24A0FEC79248273AB0229D691050B4F5A81C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GPlanAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class CreateUpdatePlanApprovalRequestDTO extends BaseRequestDTO {
    private List<GPlanAppr> approvalList;
    private Long planNumber;
    private Long planRevision;
    private String planApprovalStatus;
    
    public List<GPlanAppr> getApprovalList() {
        return approvalList;
    }

    public void setApprovalList(List<GPlanAppr> approvalList) {
        this.approvalList = approvalList;
    }

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }

    public Long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = planRevision;
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }
    
}

// LINT_TAG 69D41614C52CF12461400AABD0FE43E60A7EC6ED511F2837CE9D4649EBEE60D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class ManufacturingPlanListRequestDTO extends BaseRequestDTO{
    
    private Long planNumber;
    private Long planRevision;
    private String partNumber;
    private String partRevision;
    private String mrbRevision;
    private String alternate;
    private String planningApprovalType;
    private String planApprovalStatus;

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

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getMrbRevision() {
        return mrbRevision;
    }

    public void setMrbRevision(String mrbRevision) {
        this.mrbRevision = mrbRevision;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public String getPlanningApprovalType() {
        return planningApprovalType;
    }

    public void setPlanningApprovalType(String planningApprovalType) {
        this.planningApprovalType = planningApprovalType;
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }
}

// LINT_TAG 9B3C3940BDBE04F5563E53C15D5BBD6F1319802FF49F5F7BBABE16AC26D066D1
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
}

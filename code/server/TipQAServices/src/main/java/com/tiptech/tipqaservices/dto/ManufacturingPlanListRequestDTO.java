// LINT_TAG 22736F7C262DC047B5AB23730BE938689CB0489DFC57C6F8466E4CF54B346F65
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class ManufacturingPlanListRequestDTO extends BaseRequestDTO{
    
    private Long planNumber;
    private Long planRevision;
    private String partNumber;
    private String partRevision;
    private String mrbRevision;
    private String alternate;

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

    
}

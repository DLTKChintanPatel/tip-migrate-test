// LINT_TAG 3D57316C118BD6907D8506A969031DB2F77A0A28162F7D365D8BA0C0D93BD8A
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

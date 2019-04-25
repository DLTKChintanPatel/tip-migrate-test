// LINT_TAG 432593638277A03C89935724B947BD6F36D7691F7023148241536D78E07DA92
package com.tiptech.tipqadatamodel.domain;


public class SnSpecInstructionsExt extends DomainBase {
    private long specInstSn;
    private long specInstRev;
    private String businessUnit;
    private Long planNumber;
    private Long planRevision;
    private String planApprovalStatus;
    private long snSpecInstructionsPk;

    public long getSpecInstSn() {
        return specInstSn;
    }

    public void setSpecInstSn(long specInstSn) {
        this.specInstSn = specInstSn;
    }

    public long getSpecInstRev() {
        return specInstRev;
    }

    public void setSpecInstRev(long specInstRev) {
        this.specInstRev = specInstRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public long getSnSpecInstructionsPk() {
        return snSpecInstructionsPk;
    }

    public void setSnSpecInstructionsPk(long snSpecInstructionsPk) {
        this.snSpecInstructionsPk = snSpecInstructionsPk;
    }
    
}

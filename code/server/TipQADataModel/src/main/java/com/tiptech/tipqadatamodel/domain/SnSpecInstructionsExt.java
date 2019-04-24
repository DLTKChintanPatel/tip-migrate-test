package com.tiptech.tipqadatamodel.domain;


public class SnSpecInstructionsExt extends DomainBase {
    private long specInstSn;
    private long specInstRev;
    private String businessUnit;
    private long planNumber;
    private long planRevision;
    private String planApprovalStatus;
    private long snSpecInstructionsPk;

    public void setSpecInstSn(long specInstSn) {
        this.specInstSn = specInstSn;
    }

    public void setSpecInstRev(long specInstRev) {
        this.specInstRev = specInstRev;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public void setSnSpecInstructionsPk(long snSpecInstructionsPk) {
        this.snSpecInstructionsPk = snSpecInstructionsPk;
    }

    public long getSpecInstSn() {
        return specInstSn;
    }

    public long getSpecInstRev() {
        return specInstRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public long getSnSpecInstructionsPk() {
        return snSpecInstructionsPk;
    }
}

// LINT_TAG 791BDFA44B3F55A2AD6BCAC388D7F2258E3BC9627FF54DE796E7322CC94356F4
package com.tiptech.tipqadatamodel.domain;


public class SnSpecInstructionsExt extends DomainBase {
    private long specInstSn;
    private long specInstRev;
    private String businessUnit;
    private Long planNumber;
    private Long planRevision;
    private String planApprovalStatus;
    private long snSpecInstructionsPk;
    private Long approvalMtsn;
    private Long attachGrpAppr;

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
        return (planNumber != null ? planNumber : 0L);
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = (planNumber != null ? planNumber : 0L);
    }

    public Long getPlanRevision() {
        return (planRevision != null ? planRevision : 0L);
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = (planRevision != null ? planRevision : 0L);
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

    public Long getApprovalMtsn() {
        return approvalMtsn;
    }

    public void setApprovalMtsn(Long approvalMtsn) {
        this.approvalMtsn = approvalMtsn;
    }

    public Long getAttachGrpAppr() {
        return attachGrpAppr;
    }

    public void setAttachGrpAppr(Long attachGrpAppr) {
        this.attachGrpAppr = attachGrpAppr;
    }
    
}

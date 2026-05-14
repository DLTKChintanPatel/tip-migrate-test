// LINT_TAG 64030E4B074597FDCB8C2EB33839488B13ED19B8C7E7E89B954158A4789C432C
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "SN_SPEC_INSTRUCTIONS_EXT")
public class SnSpecInstructionsExt extends DomainBase {
    @Column(name = "SPEC_INST_SN", nullable = false)
    private long specInstSn;
    @Column(name = "SPEC_INST_REV", nullable = false)
    private long specInstRev;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "PLAN_NUMBER", nullable = false)
    private Long planNumber;
    @Column(name = "PLAN_REVISION", nullable = false)
    private Long planRevision;
    @Column(name = "PLAN_APPROVAL_STATUS", length = 8)
    private String planApprovalStatus;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SN_SPEC_INSTRUCTIONS_PK")
    private long snSpecInstructionsPk;
    @Column(name = "APPROVAL_MTSN")
    private Long approvalMtsn;
    @Column(name = "ATTACH_GRP_APPR")
    private Long attachGrpAppr;
    @Column(name = "RECORD_CHANGED", length = 1)
    private String recordChanged;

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

    public String getRecordChanged() {
        return recordChanged;
    }

    public void setRecordChanged(String recordChanged) {
        this.recordChanged = recordChanged;
    }
}
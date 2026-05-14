// LINT_TAG 77988C54DEEA9024EA54082E602A3E7091A2A8A30B30F3004A81C3212EFAD834

package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "OP_CRIT_REQ_TOOLS")
public class OpCritRequiredTools extends DomainBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "OP_CRIT_REQ_TOOLS_PK")
    private long opCritReqToolsPk;
    @Column(name = "OPERATION_CODE", nullable = false, length = 15)
    private String operationCode;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ASSET_NAME", nullable = false, length = 80)
    private String assetName;
    @Column(name = "ASSET_TYPE", nullable = false, length = 1)
    private String assetType;
    @Column(name = "PLAN_NUMBER", nullable = false)
    private long planNumber;
    @Column(name = "PLAN_REVISION", nullable = false)
    private long planRevision;

    public OpCritRequiredTools() {
    }

    public long getOpCritReqToolsPk() {
        return opCritReqToolsPk;
    }

    public void setOpCritReqToolsPk(long opCritReqToolsPk) {
        this.opCritReqToolsPk = opCritReqToolsPk;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAssetName() {
        return assetName;
    }

    public void setAssetName(String assetName) {
        this.assetName = assetName;
    }

    public String getAssetType() {
        return assetType;
    }

    public void setAssetType(String assetType) {
        this.assetType = assetType;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

}
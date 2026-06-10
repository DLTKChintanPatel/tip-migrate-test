// LINT_TAG 77988C54DEEA9024EA54082E602A3E7091A2A8A30B30F3004A81C3212EFAD834

package com.tiptech.tipqadatamodel.domain;


public class OpCritRequiredTools extends DomainBase{
    private long opCritReqToolsPk;
    private String operationCode;
    private long revision;
    private String businessUnit;
    private String assetName;
    private String assetType;
    private long planNumber;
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

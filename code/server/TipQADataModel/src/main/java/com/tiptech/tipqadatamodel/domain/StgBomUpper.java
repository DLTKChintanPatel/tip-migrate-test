// LINT_TAG AECEDD27D2704ED4D9CD4CB7593CFA38277C72AD7D9BD340B7A51A84B1A7CD1B

package com.tiptech.tipqadatamodel.domain;


public class StgBomUpper extends StgMasterBase {
    private long bomUpperId;
    private String ulPartNumber;
    private String ulPartRev;
    private String businessUnit;
    private String rStatus;
    private String transType;
    private String workOrder;
    private Long ulBomMtsn;
    private long attachmentGrp;
    private String alternate;
    private Long bomConfigId;

    public long getBomUpperId() {
        return bomUpperId;
    }

    public void setBomUpperId(long bomUpperId) {
        this.bomUpperId = bomUpperId;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public String getUlPartRev() {
        return ulPartRev;
    }

    public void setUlPartRev(String ulPartRev) {
        this.ulPartRev = ulPartRev;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @Override
    public String getrStatus() {
        return rStatus;
    }

    @Override
    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    @Override
    public String getTransType() {
        return transType;
    }

    @Override
    public void setTransType(String transType) {
        this.transType = transType;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getUlBomMtsn() {
        return ulBomMtsn;
    }

    public void setUlBomMtsn(Long ulBomMtsn) {
        this.ulBomMtsn = ulBomMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public Long getBomConfigId() {
        return bomConfigId;
    }

    public void setBomConfigId(Long bomConfigId) {
        this.bomConfigId = bomConfigId;
    }

    @Override
    public String toString() {
        return "StgBomUpper{" + "bomUpperId=" + bomUpperId + ", ulPartNumber=" + ulPartNumber + ", ulPartRev=" + ulPartRev + ", businessUnit=" + businessUnit + ", rStatus=" + rStatus + ", transType=" + transType + ", workOrder=" + workOrder + ", ulBomMtsn=" + ulBomMtsn + ", attachmentGrp=" + attachmentGrp + ", alternate=" + alternate + ", bomConfigId=" + bomConfigId + '}';
    }
    
    
}

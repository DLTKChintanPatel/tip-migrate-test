// LINT_TAG B43AB2E6ED7893C5C22074A7BBEE0C15C0153D712B9DDFE251E3B1D7F494A300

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
}

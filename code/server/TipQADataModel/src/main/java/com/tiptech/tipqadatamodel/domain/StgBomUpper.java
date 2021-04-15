// LINT_TAG 6BB21E50E1246116BB450DE1B6050E57CD874B37B808C63E781CC93CE68AA6A9

package com.tiptech.tipqadatamodel.domain;


public class StgBomUpper extends StgMasterBase {
    private long bomUpperId;
    private String ulPartNumber;
    private String ulPartRev;
    private String businessUnit;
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
        return "StgBomUpper{" + "bomUpperId=" + bomUpperId + ", ulPartNumber=" + ulPartNumber + ", ulPartRev=" + ulPartRev + ", businessUnit=" + businessUnit + ", workOrder=" + workOrder + ", ulBomMtsn=" + ulBomMtsn + ", attachmentGrp=" + attachmentGrp + ", alternate=" + alternate + ", bomConfigId=" + bomConfigId + '}';
    }
    
    
}

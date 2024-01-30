// LINT_TAG 312A49FE7563AF879693E4B89F8976A8F42EF19C059023081FE54682C185FE11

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
    private String bomConfigId;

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

    public String getBomConfigId() {
        return bomConfigId;
    }

    public void setBomConfigId(String bomConfigId) {
        this.bomConfigId = bomConfigId;
    }

    @Override
    public String toString() {
        return "StgBomUpper{" + "bomUpperId=" + bomUpperId + ", ulPartNumber=" + ulPartNumber + ", ulPartRev=" + ulPartRev + ", businessUnit=" + businessUnit + ", workOrder=" + workOrder + ", ulBomMtsn=" + ulBomMtsn + ", attachmentGrp=" + attachmentGrp + ", alternate=" + alternate + ", bomConfigId=" + bomConfigId + '}';
    }
    
    
}

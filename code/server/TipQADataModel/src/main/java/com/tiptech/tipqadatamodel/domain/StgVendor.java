// LINT_TAG 9A1F1A6480E146712B102529DACB52AC0BA36AFC7422F27AA6F18D649FA904B1

package com.tiptech.tipqadatamodel.domain;

public class StgVendor extends StgMasterBase {
    private String vNumber;
    private String vName;
    private Long poYrToDateAmt;
    private Long pymntYrToDateAmt;
    private Long prevsYrPoTotalAmt;
    private String parentVNumber;
    private String subtierType;
    private String vType;
    private long vendorId;

    public String getvNumber() {
        return vNumber;
    }

    public void setvNumber(String vNumber) {
        this.vNumber = vNumber;
    }

    public String getvName() {
        return vName;
    }

    public void setvName(String vName) {
        this.vName = vName;
    }

    public Long getPoYrToDateAmt() {
        return poYrToDateAmt;
    }

    public void setPoYrToDateAmt(Long poYrToDateAmt) {
        this.poYrToDateAmt = poYrToDateAmt;
    }

    public Long getPymntYrToDateAmt() {
        return pymntYrToDateAmt;
    }

    public void setPymntYrToDateAmt(Long pymntYrToDateAmt) {
        this.pymntYrToDateAmt = pymntYrToDateAmt;
    }

    public Long getPrevsYrPoTotalAmt() {
        return prevsYrPoTotalAmt;
    }

    public void setPrevsYrPoTotalAmt(Long prevsYrPoTotalAmt) {
        this.prevsYrPoTotalAmt = prevsYrPoTotalAmt;
    }

    public String getParentVNumber() {
        return parentVNumber;
    }

    public void setParentVNumber(String parentVNumber) {
        this.parentVNumber = parentVNumber;
    }

    public String getSubtierType() {
        return subtierType;
    }

    public void setSubtierType(String subtierType) {
        this.subtierType = subtierType;
    }

    public String getvType() {
        return vType;
    }

    public void setvType(String vType) {
        this.vType = vType;
    }

    public long getVendorId() {
        return vendorId;
    }

    public void setVendorId(long vendorId) {
        this.vendorId = vendorId;
    }

    @Override
    public String toString() {
        return "StgVendor{" + "vNumber=" + vNumber + ", vName=" + vName + ", poYrToDateAmt=" + poYrToDateAmt + ", pymntYrToDateAmt=" + pymntYrToDateAmt + ", prevsYrPoTotalAmt=" + prevsYrPoTotalAmt + ", parentVNumber=" + parentVNumber + ", subtierType=" + subtierType + ", vType=" + vType + ", vendorId=" + vendorId + '}';
    }
    
}

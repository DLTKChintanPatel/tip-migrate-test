// LINT_TAG 63BBD327E9AB95083C7249B32395C6003D01E1BB602463B6B759DA7D5AEC1F07

package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

public class StgVendor extends StgMasterBase {
    private String vNumber;
    private String vName;
    private BigDecimal poYrToDateAmt;
    private BigDecimal pymntYrToDateAmt;
    private BigDecimal prevsYrPoTotalAmt;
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

    public BigDecimal getPoYrToDateAmt() {
        return poYrToDateAmt;
    }

    public void setPoYrToDateAmt(BigDecimal poYrToDateAmt) {
        this.poYrToDateAmt = poYrToDateAmt;
    }

    public BigDecimal getPymntYrToDateAmt() {
        return pymntYrToDateAmt;
    }

    public void setPymntYrToDateAmt(BigDecimal pymntYrToDateAmt) {
        this.pymntYrToDateAmt = pymntYrToDateAmt;
    }

    public BigDecimal getPrevsYrPoTotalAmt() {
        return prevsYrPoTotalAmt;
    }

    public void setPrevsYrPoTotalAmt(BigDecimal prevsYrPoTotalAmt) {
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

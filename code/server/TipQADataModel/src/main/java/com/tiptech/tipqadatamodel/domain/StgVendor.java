// LINT_TAG 168D3C98038F16D75DB3BD42FEC97DBF4652A9EE45746A6C91C824D29FD5E00E

package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

public class StgVendor extends StgMasterBase {
    private String VNumber;
    private String VName;
    private BigDecimal poYrToDateAmt;
    private BigDecimal pymntYrToDateAmt;
    private BigDecimal prevsYrPoTotalAmt;
    private String parentVNumber;
    private String subtierType;
    private String VType;
    private long vendorId;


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

    public long getVendorId() {
        return vendorId;
    }

    public void setVendorId(long vendorId) {
        this.vendorId = vendorId;
    }

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public String getVName() {
        return VName;
    }

    public void setVName(String VName) {
        this.VName = VName;
    }

    public String getVType() {
        return VType;
    }

    public void setVType(String VType) {
        this.VType = VType;
    }


    @Override
    public String toString() {
        return "StgVendor{" + "vNumber=" + VNumber + ", vName=" + VName + ", poYrToDateAmt=" + poYrToDateAmt + ", pymntYrToDateAmt=" + pymntYrToDateAmt + ", prevsYrPoTotalAmt=" + prevsYrPoTotalAmt + ", parentVNumber=" + parentVNumber + ", subtierType=" + subtierType + ", vType=" + VType + ", vendorId=" + vendorId + '}';
    }
    
}

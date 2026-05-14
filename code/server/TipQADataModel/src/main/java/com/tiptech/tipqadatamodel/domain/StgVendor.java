// LINT_TAG 168D3C98038F16D75DB3BD42FEC97DBF4652A9EE45746A6C91C824D29FD5E00E

package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_VENDOR")
public class StgVendor extends StgMasterBase {
    @Column(name = "V_NUMBER", nullable = false, length = 30)
    private String VNumber;
    @Column(name = "V_NAME", length = 80)
    private String VName;
    @Column(name = "PO_YR_TO_DATE_AMT")
    private BigDecimal poYrToDateAmt;
    @Column(name = "PYMNT_YR_TO_DATE_AMT")
    private BigDecimal pymntYrToDateAmt;
    @Column(name = "PREVS_YR_PO_TOTAL_AMT")
    private BigDecimal prevsYrPoTotalAmt;
    @Column(name = "PARENT_V_NUMBER", length = 30)
    private String parentVNumber;
    @Column(name = "SUBTIER_TYPE", nullable = false, length = 1)
    private String subtierType;
    @Column(name = "V_TYPE", length = 25)
    private String VType;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "VENDOR_ID")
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
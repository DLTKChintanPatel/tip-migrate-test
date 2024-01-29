/*
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author Paul
 */
public class AsBuiltUlInfoDTO {

    private long ulsn;
    private BigDecimal ulRev;
    private String ulSerialNumber;
    private String ulPartNumber;
    private String ulPartRev;
    private String custSerialNum;
    private String partDescription;

    public AsBuiltUlInfoDTO() {
    }

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }

    public String getUlSerialNumber() {
        return ulSerialNumber;
    }

    public void setUlSerialNumber(String ulSerialNumber) {
        this.ulSerialNumber = ulSerialNumber;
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

    public String getCustSerialNum() {
        return custSerialNum;
    }

    public void setCustSerialNum(String custSerialNum) {
        this.custSerialNum = custSerialNum;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }

}

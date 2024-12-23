// LINT_TAG 756A3201B6A4943751AB1D83101499F59CD411CB860659BABF81744DB6959711
package com.tiptech.tipqadatamodel.domain;

/**
 * @author touhid
 */
public class StgAsl extends StgCommon {
    private String supplierNumber;
    private String siteCode;
    private String partNumber;
    private String commodityCode;
    private String status;


    //Non db field
    private String supplierStatus;

    public StgAsl() {
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    @Override
    public String toString() {
        return "StgAsl{" +
                "supplierNumber='" + supplierNumber + '\'' +
                ", siteCode='" + siteCode + '\'' +
                ", partNumber='" + partNumber + '\'' +
                ", commodityCode='" + commodityCode + '\'' +
                ", status='" + status + '\'' +
                '}';
    }
}


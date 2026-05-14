// LINT_TAG 756A3201B6A4943751AB1D83101499F59CD411CB860659BABF81744DB6959711
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 * @author touhid
 */
@AttributeOverride(name = "id", column = @Column(name = "ASL_ID"))
@Entity
@Table(name = "STG_ASL")
public class StgAsl extends StgCommon {
    @Column(name = "SUPPLIER_NUMBER", length = 30)
    private String supplierNumber;
    @Column(name = "SITE_CODE", nullable = false, length = 15)
    private String siteCode;
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "COMMODITY_CODE", length = 81)
    private String commodityCode;
    @Column(name = "SUPPLIER_STATUS", nullable = false, length = 20)
    private String status;


    //Non db field
    @Transient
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

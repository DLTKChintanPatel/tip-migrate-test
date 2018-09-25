// LINT_TAG 5A2D79A151CAB50815EF7F663CF6A7CF581F937F7343BCE1334CC3D7178D1348
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class LoginIdSupplierAccessHistoryDTO {

    private String supplier;
    private String supplierName;
    private String siteCode;
    private Date dateModified;
    private String whoModified;
    private String recordStatus;

    public LoginIdSupplierAccessHistoryDTO() {}

    public LoginIdSupplierAccessHistoryDTO(Object[] queryResult) {
        this.dateModified = (Date) queryResult[0];
        this.whoModified = (String) queryResult[1];
        this.supplier = (String) queryResult[2];
        this.supplierName = (String) queryResult[3];
        this.siteCode = (String) queryResult[4];
        this.recordStatus = (String) queryResult[5];
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getRecordStatus() {
        return recordStatus;
    }

    public void setRecordStatus(String recordStatus) {
        this.recordStatus = recordStatus;
    }
}

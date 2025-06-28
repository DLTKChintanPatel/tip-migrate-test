// LINT_TAG 473F77425CFDC56DD52B20D285C136D00E31970A679635E248E9F9BA203F66FE
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class LoginIdSupplierAccessHistoryDTO {

    private String supplier;
    private String supplierName;
    private String siteCode;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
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

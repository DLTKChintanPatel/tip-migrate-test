// LINT_TAG FD645E59107E737B233604FE9CEDE044468EC7D5A9114CBC45CA339F3C6EAA17
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class LoginIdSupplierAccessDTO {

    private BigDecimal acIdSupplierRelPk;
    private String supplier;
    private String supplierName;
    private String siteCode;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String isDefault;

    public BigDecimal getAcIdSupplierRelPk() {
        return acIdSupplierRelPk;
    }

    public void setAcIdSupplierRelPk(BigDecimal acIdSupplierRelPk) {
        this.acIdSupplierRelPk = acIdSupplierRelPk;
    }

    public LoginIdSupplierAccessDTO() {}

    public LoginIdSupplierAccessDTO(Object[] queryResult) {
        this.acIdSupplierRelPk = (BigDecimal) queryResult[0];
        this.supplier = (String) queryResult[1];
        this.supplierName = (String) queryResult[2];
        this.siteCode = (String) queryResult[3];
        this.isDefault = (String) queryResult[4];
        this.whoModified = (String) queryResult[5];
        this.dateModified = (Date) queryResult[6];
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

    public String getIsDefault() {
        return isDefault;
    }

    public void setIsDefault(String isDefault) {
        this.isDefault = isDefault;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
}

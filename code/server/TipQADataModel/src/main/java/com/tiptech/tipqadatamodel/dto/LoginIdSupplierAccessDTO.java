// LINT_TAG FDFC249559E611EED461973792413997C616DB4C259EAAEC87D58A833E01D030
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class LoginIdSupplierAccessDTO {

    private String supplier;
    private String supplierName;
    private Date dateModified;
    private String whoModified;
    private String isDefault;

    public LoginIdSupplierAccessDTO() {}

    public LoginIdSupplierAccessDTO(Object[] queryResult) {
        this.supplier = (String) queryResult[0];
        this.supplierName = (String) queryResult[1];
        this.isDefault = (String) queryResult[2];
        this.whoModified = (String) queryResult[3];
        this.dateModified = (Date) queryResult[4];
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
}

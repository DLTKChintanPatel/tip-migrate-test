// LINT_TAG FD7D323B63389B40ED5BF13DF969A42D8FA45F1D7B4BB7C21464271C36E9DC9D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


import java.util.Date;

/**
 *
 * @author avmin
 */
public class AcIdSupplierRel extends DomainBase {
     private long aCIdSupplierRelPk;
     private String loginid;
     private String supplierNumber;
     private String siteCode;
     private String businessUnit;
     private Date dateModified;
     private String whoModified;
     private String recordStatus;
     private String isDefault;

    public long getaCIdSupplierRelPk() {
        return aCIdSupplierRelPk;
    }

    public void setaCIdSupplierRelPk(long aCIdSupplierRelPk) {
        this.aCIdSupplierRelPk = aCIdSupplierRelPk;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getRecordStatus() {
        return recordStatus;
    }

    public void setRecordStatus(String recordStatus) {
        this.recordStatus = recordStatus;
    }

    public String getIsDefault() {
        return isDefault;
    }

    public void setIsDefault(String isDefault) {
        this.isDefault = isDefault;
    }
     
     
}

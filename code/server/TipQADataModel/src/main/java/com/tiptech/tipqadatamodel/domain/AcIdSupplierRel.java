// LINT_TAG FD7D323B63389B40ED5BF13DF969A42D8FA45F1D7B4BB7C21464271C36E9DC9D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author avmin
 */
@Entity
@Table(name = "AC_ID_SUPPLIER_REL")
public class AcIdSupplierRel extends DomainBase {
     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "AC_ID_SUPPLIER_REL_PK")
     private long aCIdSupplierRelPk;
     @Column(name = "LOGINID", nullable = false, length = 8)
     private String loginid;
     @Column(name = "SUPPLIER_NUMBER", nullable = false, length = 30)
     private String supplierNumber;
     @Column(name = "SITE_CODE", length = 15)
     private String siteCode;
     @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
     private String businessUnit;
     @Column(name = "DATE_MODIFIED", nullable = false, length = 7)
     private Date dateModified;
     @Column(name = "WHO_MODIFIED", nullable = false, length = 8)
     private String whoModified;
     @Column(name = "RECORD_STATUS", length = 10)
     private String recordStatus;
     @Column(name = "IS_DEFAULT", nullable = false, length = 1)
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
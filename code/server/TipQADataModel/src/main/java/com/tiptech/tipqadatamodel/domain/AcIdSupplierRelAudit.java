// LINT_TAG 510ACF516219AFE57B9D295B756EEE9701A78E6FE6363BB897AB17D2B8971041
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Date;

/**
 *
 * @author avmin
 */
public class AcIdSupplierRelAudit implements Serializable {
    private long aCIdSupplierRelAuditPk;
    private String loginid;
    private String supplierNumber;
    private String siteCode;
    private String businessUnit;
    private Date dateModified;
    private String whoModified;
    private String recordStatus;
    private String isDefault;

    public AcIdSupplierRelAudit(AcIdSupplierRel acIdSupplierRel) {
        this.loginid = acIdSupplierRel.getLoginid();
        this.supplierNumber = acIdSupplierRel.getSupplierNumber();
        this.siteCode = acIdSupplierRel.getSiteCode();
        this.businessUnit = acIdSupplierRel.getBusinessUnit();
        this.dateModified = acIdSupplierRel.getDateModified();
        this.whoModified = acIdSupplierRel.getWhoModified();
        this.recordStatus = acIdSupplierRel.getRecordStatus();
        this.isDefault = acIdSupplierRel.getIsDefault();
    }

    public long getaCIdSupplierRelAuditPk() {
        return aCIdSupplierRelAuditPk;
    }

    public void setaCIdSupplierRelAuditPk(long aCIdSupplierRelAuditPk) {
        this.aCIdSupplierRelAuditPk = aCIdSupplierRelAuditPk;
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

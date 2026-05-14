// LINT_TAG 3BBA18930DDA7BB8A216715A3283B574F13001649B60475277FE080FD3473A26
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
@Table(name = "AC_ID_SUPPLIER_REL_AUDIT")
public class AcIdSupplierRelAudit extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "AC_ID_SUPPLIER_REL_AUDIT_PK")
    private long aCIdSupplierRelAuditPk;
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

    public AcIdSupplierRelAudit() {
    }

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
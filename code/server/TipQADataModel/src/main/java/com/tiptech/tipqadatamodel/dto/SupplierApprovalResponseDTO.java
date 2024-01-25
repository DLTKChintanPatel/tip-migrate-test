/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author lgh
 */
public class SupplierApprovalResponseDTO extends BaseDTO{

    private String siteCode;
    private String supplierStatus;
    private String mrpStatus;
    private String description;
    private String reasonStatusChanged;
    private String loginid;
    private Date dateRevised;
    private String revisedBy;
    private String businessUnit;

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getMrpStatus() {
        return mrpStatus;
    }

    public void setMrpStatus(String mrpStaus) {
        this.mrpStatus = mrpStaus;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getReasonStatusChanged() {
        return reasonStatusChanged;
    }

    public void setReasonStatusChanged(String reasonStatusChanged) {
        this.reasonStatusChanged = reasonStatusChanged;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    
    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}

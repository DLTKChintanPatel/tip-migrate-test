// LINT_TAG FE239C516C11E17E1CFDA6BFA6B483327DA933274D56328DC6AA9A3E3E53ADEE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;


public class SupplierStatusDTO {

    private String VNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date CDatetime;
    private String loginid;
    private String newStatus;
    private String statusDescription;
    private String CReason;
    private String businessUnit;
    private String supplierStatus;
    private String siteCode;

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public Date getCDatetime() {
        return CDatetime;
    }

    public void setCDatetime(Date CDatetime) {
        this.CDatetime = CDatetime;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getNewStatus() {
        return newStatus;
    }

    public void setNewStatus(String newStatus) {
        this.newStatus = newStatus;
    }

    public String getStatusDescription() {
        return statusDescription;
    }

    public void setStatusDescription(String statusDescription) {
        this.statusDescription = statusDescription;
    }

    public String getCReason() {
        return CReason;
    }

    public void setCReason(String CReason) {
        this.CReason = CReason;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    @Override
    public String toString() {
        return "SupplierStatusDTO{" + "VNumber=" + VNumber + ", CDatetime=" + CDatetime + ", loginid=" + loginid + ", newStatus=" + newStatus + ", statusDescription=" + statusDescription + ", CReason=" + CReason + ", businessUnit=" + businessUnit + ", supplierStatus=" + supplierStatus + ", siteCode=" + siteCode + '}';
    }
    
}

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import java.util.Date;


public class SupplierStatusCreateRequestDTO {
     private String loginId;
     private String statusCode;
     private String statusDesc;
     private String supplierStatus;
     private String revisedBy;
     private Date dateRevised;
     private String RStatus;
     private String businessUnit;
     private String appliesToSupplier;
     private String appliesToPart;
     private String appliesToCommodity;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getStatusCode() {
        return statusCode;
    }

    public void setStatusCode(String statusCode) {
        this.statusCode = statusCode;
    }

    public String getStatusDesc() {
        return statusDesc;
    }

    public void setStatusDesc(String statusDesc) {
        this.statusDesc = statusDesc;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToSupplier() {
        return appliesToSupplier;
    }

    public void setAppliesToSupplier(String appliesToSupplier) {
        this.appliesToSupplier = appliesToSupplier;
    }

    public String getAppliesToPart() {
        return appliesToPart;
    }

    public void setAppliesToPart(String appliesToPart) {
        this.appliesToPart = appliesToPart;
    }

    public String getAppliesToCommodity() {
        return appliesToCommodity;
    }

    public void setAppliesToCommodity(String appliesToCommodity) {
        this.appliesToCommodity = appliesToCommodity;
    }
     
}

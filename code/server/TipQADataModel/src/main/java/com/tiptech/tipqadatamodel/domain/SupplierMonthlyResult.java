/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


/**
 *
 * @author mob
 */
public class SupplierMonthlyResult {
    
    private String supplier;
    private String supplierName;
    private String mrpStatus;
    private String parentSupplierId;
    private String surveyApprovalClass;
    private String siteCode;


    public SupplierMonthlyResult(Object[] queryResult) {
        this.supplier = (String)queryResult[0];
        this.supplierName = (String)queryResult[1];
        this.mrpStatus = (String)queryResult[2];
        this.parentSupplierId = (String)queryResult[3];
        this.surveyApprovalClass = (String)queryResult[4];
        this.siteCode = (String)queryResult[5];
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

    public String getMrpStatus() {
        return mrpStatus;
    }

    public void setMrpStatus(String mrpStatus) {
        this.mrpStatus = mrpStatus;
    }

    public String getParentSupplierId() {
        return parentSupplierId;
    }

    public void setParentSupplierId(String parentSupplierId) {
        this.parentSupplierId = parentSupplierId;
    }

    public String getSurveyApprovalClass() {
        return surveyApprovalClass;
    }

    public void setSurveyApprovalClass(String surveyApprovalClass) {
        this.surveyApprovalClass = surveyApprovalClass;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
    
    
}

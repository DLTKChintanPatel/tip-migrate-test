/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class SupplierRecoveryRequestDTO {
    
    private String loginId;
    private String[] supplierList;
    private String[] caNumberList;
    private String[] referenceDocumentList;
    private String[] docTypeLIst;
    private String businessUnit;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String[] getSupplierList() {
        return supplierList;
    }

    public void setSupplierList(String[] supplierList) {
        this.supplierList = supplierList;
    }

    public String[] getCaNumberList() {
        return caNumberList;
    }

    public void setCaNumberList(String[] caNumberList) {
        this.caNumberList = caNumberList;
    }

    public String[] getReferenceDocumentList() {
        return referenceDocumentList;
    }

    public void setReferenceDocumentList(String[] referenceDocumentList) {
        this.referenceDocumentList = referenceDocumentList;
    }

    public String[] getDocTypeLIst() {
        return docTypeLIst;
    }

    public void setDocTypeLIst(String[] docTypeLIst) {
        this.docTypeLIst = docTypeLIst;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}

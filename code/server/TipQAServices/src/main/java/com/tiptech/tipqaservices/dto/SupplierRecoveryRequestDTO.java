/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import java.util.List;


public class SupplierRecoveryRequestDTO {
    
    private String loginId;
    private List<String> supplierList;
    private List<String> caNumberList;
    private List<String> referenceDocumentList;
    private List<String> docTypeLIst;
    private String businessUnit;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public List<String> getSupplierList() {
        return supplierList;
    }

    public void setSupplierList(List<String> supplierList) {
        this.supplierList = supplierList;
    }

    public List<String> getCaNumberList() {
        return caNumberList;
    }

    public void setCaNumberList(List<String> caNumberList) {
        this.caNumberList = caNumberList;
    }

    public List<String> getReferenceDocumentList() {
        return referenceDocumentList;
    }

    public void setReferenceDocumentList(List<String> referenceDocumentList) {
        this.referenceDocumentList = referenceDocumentList;
    }

    public List<String> getDocTypeLIst() {
        return docTypeLIst;
    }

    public void setDocTypeLIst(List<String> docTypeLIst) {
        this.docTypeLIst = docTypeLIst;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}

// LINT_TAG 8EC755C97BF27CA177F13747DB4EB9F129D87F77EC6B961992904EA640D72704
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author pkk
 */
public class AuditTypeCommonCritRequestDTO {
    private String auditTypeCode;
    private String rStatus;
    private boolean activatedCriterias;
    private boolean getAllRecords;
    private String businessUnit;
    private Boolean queryLbu = false;
    
    public AuditTypeCommonCritRequestDTO() { }
    
    public AuditTypeCommonCritRequestDTO(String auditTypeCode, String rStatus) {
        this.auditTypeCode = auditTypeCode;
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Boolean getQueryLbu() {
        return queryLbu;
    }

    public void setQueryLbu(Boolean queryLbu) {
        this.queryLbu = queryLbu;
    }

    public String getAuditTypeCode() {
        return auditTypeCode;
    }

    public void setAuditTypeCode(String auditTypeCode) {
        this.auditTypeCode = auditTypeCode;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public boolean isActivatedCriterias() {
        return activatedCriterias;
    }

    public void setActivatedCriterias(boolean activatedCriterias) {
        this.activatedCriterias = activatedCriterias;
    }

    public boolean isGetAllRecords() {
        return getAllRecords;
    }

    public void setGetAllRecords(boolean getAllRecords) {
        this.getAllRecords = getAllRecords;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
//        if (this.getrStatus() == null) {
//            String message = "Audit Type to Common Criteria request expects a value for the following : \nReceived the values :\nr Status : " + getrStatus();
//            throw new IllegalArgumentException(message);
//        } 
        result = true;
        
        return result;
    }
    
}

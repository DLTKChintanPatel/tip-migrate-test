// LINT_TAG E0AD2D64CB9D978688B119F9BBF00A1A207A6E308A29C62603E0DAABE43A72CC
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
    
    public AuditTypeCommonCritRequestDTO() { }
    
    public AuditTypeCommonCritRequestDTO(String auditTypeCode, String rStatus) {
        this.auditTypeCode = auditTypeCode;
        this.rStatus = rStatus;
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

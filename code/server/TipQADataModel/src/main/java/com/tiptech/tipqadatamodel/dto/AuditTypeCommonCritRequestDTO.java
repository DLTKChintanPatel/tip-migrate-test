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
    
    
    
}

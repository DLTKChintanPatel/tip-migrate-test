/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmAuditToCrit;
import java.util.List;

/**
 *
 * @author pkk
 */
public class AuditTypeCommCritSaveRequestDTO {
    private String auditTypeCode;
    private boolean activateCriterias;
    private List<AmAuditToCrit> auditAuditTypeToCommonCritList;
    private String loginId;

    public String getAuditTypeCode() {
        return auditTypeCode;
    }

    public void setAuditTypeCode(String auditTypeCode) {
        this.auditTypeCode = auditTypeCode;
    }

    public List<AmAuditToCrit> getAuditAuditTypeToCommonCritList() {
        return auditAuditTypeToCommonCritList;
    }

    public void setAuditAuditTypeToCommonCritList(List<AmAuditToCrit> auditAuditTypeToCommonCritList) {
        this.auditAuditTypeToCommonCritList = auditAuditTypeToCommonCritList;
    }

    public boolean isActivateCriterias() {
        return activateCriterias;
    }

    public void setActivateCriterias(boolean activateCriterias) {
        this.activateCriterias = activateCriterias;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getLoginId() == null) {
            String message = "Audit Type Comm Crit Save request expects a value for the following : \nReceived the values :\nLogin ID : " + getLoginId();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}

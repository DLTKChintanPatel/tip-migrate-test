/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmProcessToCrit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class AmProcessToCritSaveOrUpdateRequestDTO extends BaseDTO{
    private List<AmProcessToCrit> auditProcessCodeToCommonCritList;
    private String processCode;
    private String businessUnit;
    private String parentBusinessUnit;
    private String allowQueryLbuCodeMaint;
    private String loginId;
    private boolean activateCriterias;

    public List<AmProcessToCrit> getAuditProcessCodeToCommonCritList() {
        return auditProcessCodeToCommonCritList;
    }

    public void setAuditProcessCodeToCommonCritList(List<AmProcessToCrit> auditProcessCodeToCommonCritList) {
        this.auditProcessCodeToCommonCritList = auditProcessCodeToCommonCritList;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }
    
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getParentBusinessUnit() {
        return parentBusinessUnit;
    }

    public void setParentBusinessUnit(String parentBusinessUnit) {
        this.parentBusinessUnit = parentBusinessUnit;
    }

    public String getAllowQueryLbuCodeMaint() {
        return allowQueryLbuCodeMaint;
    }

    public void setAllowQueryLbuCodeMaint(String allowQueryLbuCodeMaint) {
        this.allowQueryLbuCodeMaint = allowQueryLbuCodeMaint;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public boolean isActivateCriterias() {
        return activateCriterias;
    }

    public void setActivateCriterias(boolean activateCriterias) {
        this.activateCriterias = activateCriterias;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "AM Process to Criteria Save or Update request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}

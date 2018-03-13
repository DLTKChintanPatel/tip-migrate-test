/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmPgrpToCrit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class AmPartGroupToCritSaveOrUpdateRequestDTO extends BaseDTO{
    private List<AmPgrpToCrit> auditPgrpToCommonCritList;
    private String partGroup;
    private String loginId;
    private boolean activateCriterias;

    public List<AmPgrpToCrit> getAuditPgrpToCommonCritList() {
        return auditPgrpToCommonCritList;
    }

    public void setAuditPgrpToCommonCritList(List<AmPgrpToCrit> auditPgrpToCommonCritList) {
        this.auditPgrpToCommonCritList = auditPgrpToCommonCritList;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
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
        if (this.getLoginId() == null) {
            String message = "AM Part Group to Crit Save or Update request expects a value for the following : \nReceived the values :\nLogin ID : " + getLoginId();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}

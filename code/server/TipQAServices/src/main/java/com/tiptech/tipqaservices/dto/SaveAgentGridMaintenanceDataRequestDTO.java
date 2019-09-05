// LINT_TAG 38EBA869DB9BE89653F2D1663E90E909233AB1A46BDE989F20B46B0D08F0B10E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SaveAgentGridMaintenanceDataRequestDTO extends BaseRequestDTO {
    GetAgentMaintenanceGridGenericDataDTO savedOrUpdatedObj;
    String agentType;

    public String getAgentType() {
        return agentType;
    }

    public void setAgentType(String agentType) {
        this.agentType = agentType;
    }

    public GetAgentMaintenanceGridGenericDataDTO getSavedOrUpdatedObj() {
        return savedOrUpdatedObj;
    }

    public void setSavedOrUpdatedObj(GetAgentMaintenanceGridGenericDataDTO savedOrUpdatedObj) {
        this.savedOrUpdatedObj = savedOrUpdatedObj;
    }

    
    
}

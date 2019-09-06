// LINT_TAG 12ABF21CDE58CCA89D44B122F4BF914E7DCC6D8243E94A1CECAD084C7BFF495B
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

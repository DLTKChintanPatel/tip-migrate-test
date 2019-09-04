// LINT_TAG 41096AD527FB1EF46A0AF8F8D0F97C414865DEA486133BDDD92D29BD5E7E84DD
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

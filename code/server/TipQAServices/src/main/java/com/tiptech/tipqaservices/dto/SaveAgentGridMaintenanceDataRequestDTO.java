// LINT_TAG 1F65CC381D954FD1477B8C0BD25CE22D20D72889C8E407011C3BE883C7F7D2B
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

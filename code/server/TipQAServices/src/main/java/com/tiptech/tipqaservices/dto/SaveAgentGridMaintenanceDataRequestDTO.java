// LINT_TAG 326E1FDAD875F996B975774564CFA2E22BDBCF19224489C0B44D654B52C8DC68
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

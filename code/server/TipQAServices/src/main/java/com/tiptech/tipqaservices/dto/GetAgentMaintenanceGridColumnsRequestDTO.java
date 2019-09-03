// LINT_TAG 7AEDCBA5AC63761950D887B1F214C616DFBC4383A347F549C7722D918C3264F4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetAgentMaintenanceGridColumnsRequestDTO extends BaseRequestDTO{
    
    private String agentType;

    public String getAgentType() {
        return agentType;
    }

    public void setAgentType(String agentType) {
        this.agentType = agentType;
    }
    
}

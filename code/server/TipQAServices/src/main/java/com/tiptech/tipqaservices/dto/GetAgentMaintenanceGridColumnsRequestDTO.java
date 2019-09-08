// LINT_TAG 5514560985C9E226B0FC5AB8981C1551F391C92F9441EAEC8F8266F9C6CF329D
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

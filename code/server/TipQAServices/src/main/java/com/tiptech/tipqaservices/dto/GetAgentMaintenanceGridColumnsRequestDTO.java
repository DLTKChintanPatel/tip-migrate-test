// LINT_TAG 1EFCAC53CEAF8BE22F286F1353C9206774A7FE5DE54ACACC303187AEA1385A0B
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

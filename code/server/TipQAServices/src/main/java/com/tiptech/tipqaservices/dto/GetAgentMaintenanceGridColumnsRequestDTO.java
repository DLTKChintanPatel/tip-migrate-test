// LINT_TAG 29F3F5812E263AC513459D3FF1DBBB222EF4F5D110A6D91442724C878A952E53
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

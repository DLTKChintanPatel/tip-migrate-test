// LINT_TAG 1AC4C430B00B5237EB85900EDBE9CCF73A516EF6AE736D6D863C7B41EC379971
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author mob
 */
public class AgentServersResponseDTO extends BaseDTO {
    
    private List<String> agentServers;

    public List<String> getAgentServers() {
        return agentServers;
    }

    public void setAgentServers(List<String> agentServers) {
        this.agentServers = agentServers;
    }
    
}

// LINT_TAG B2F7EBC4A464050405FEC4B500262F52E7C284A4BD5455795BF22E291A7D1CAE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;


public class GetAgentMaintenanceGridDataRequestDTO extends BaseRequestDTO{
    private String agentType;
    private String hostMrpType;
    private List<String> filteredStatuses;
    private String boundType;

    public String getBoundType() {
        return boundType;
    }

    public void setBoundType(String boundType) {
        this.boundType = boundType;
    }

    public String getAgentType() {
        return agentType;
    }

    public void setAgentType(String agentType) {
        this.agentType = agentType;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public List<String> getFilteredStatuses() {
        return filteredStatuses;
    }

    public void setFilteredStatuses(List<String> filteredStatuses) {
        this.filteredStatuses = filteredStatuses;
    }
    
}

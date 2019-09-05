// LINT_TAG 7FA6D43760E2928C0676E37991F7C28D1275CB0AD6EDEC92CDEBF169338AF5F4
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

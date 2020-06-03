// LINT_TAG FA59C193939C5051E32B9AA0B3240AE317FCDE73D5705F37406B13C09AE33777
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
    private Long skipRows;
    private Long takeRows;
    private Boolean requireTotalCount;
    private String parentTable;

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

    public Long getSkipRows() {
        return skipRows;
    }

    public void setSkipRows(Long skipRows) {
        this.skipRows = skipRows;
    }

    public Long getTakeRows() {
        return takeRows;
    }

    public void setTakeRows(Long takeRows) {
        this.takeRows = takeRows;
    }

    public Boolean getRequireTotalCount() {
        return requireTotalCount;
    }

    public void setRequireTotalCount(Boolean requireTotalCount) {
        this.requireTotalCount = requireTotalCount;
    }

    public String getParentTable() {
        return parentTable;
    }

    public void setParentTable(String parentTable) {
        this.parentTable = parentTable;
    }
}

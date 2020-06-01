// LINT_TAG 51AA13561FF463EB68771C8DA5E13258D1C45BBD69F1CB5A719992A16D54A4F1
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
}

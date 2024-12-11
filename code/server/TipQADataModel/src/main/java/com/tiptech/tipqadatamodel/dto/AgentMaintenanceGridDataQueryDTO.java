// LINT_TAG C4FEDC08269DBC1A19EC4AD21CF9036FC547534BB27D4FE6C1922FEA824E30E2
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class AgentMaintenanceGridDataQueryDTO <T> {
    private Class<T> domain;
    private String businessUnit;
    private String hostMrpType;
    private List<String> statuses;
    private String boundType;
    private String moduleCode;
    private Long skipRow;
    private Long takeRow;
    private List<FilterOptionsDTO> filterOptions;
    private List<DxDataGridCustomSourceSortDTO> sortOptions;
    private boolean filterWhenShowAllEnabled;

    public AgentMaintenanceGridDataQueryDTO() {
    }

    public Class<T> getDomain() {
        return domain;
    }

    public void setDomain(Class<T> domain) {
        this.domain = domain;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public List<String> getStatuses() {
        return statuses;
    }

    public void setStatuses(List<String> statuses) {
        this.statuses = statuses;
    }

    public String getBoundType() {
        return boundType;
    }

    public void setBoundType(String boundType) {
        this.boundType = boundType;
    }

    public String getModuleCode() {
        return moduleCode;
    }

    public void setModuleCode(String moduleCode) {
        this.moduleCode = moduleCode;
    }

    public Long getSkipRow() {
        return skipRow;
    }

    public void setSkipRow(Long skipRow) {
        this.skipRow = skipRow;
    }

    public Long getTakeRow() {
        return takeRow;
    }

    public void setTakeRow(Long takeRow) {
        this.takeRow = takeRow;
    }

    public List<FilterOptionsDTO> getFilterOptions() {
        return filterOptions;
    }

    public void setFilterOptions(List<FilterOptionsDTO> filterOptions) {
        this.filterOptions = filterOptions;
    }

    public List<DxDataGridCustomSourceSortDTO> getSortOptions() {
        return sortOptions;
    }

    public void setSortOptions(List<DxDataGridCustomSourceSortDTO> sortOptions) {
        this.sortOptions = sortOptions;
    }

    public boolean isFilterWhenShowAllEnabled() {
        return filterWhenShowAllEnabled;
    }

    public void setFilterWhenShowAllEnabled(boolean filterWhenShowAllEnabled) {
        this.filterWhenShowAllEnabled = filterWhenShowAllEnabled;
    }

}

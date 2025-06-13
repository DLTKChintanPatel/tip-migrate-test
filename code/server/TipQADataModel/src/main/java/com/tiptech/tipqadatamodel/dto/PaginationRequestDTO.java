package com.tiptech.tipqadatamodel.dto;

import java.util.Map;

public class PaginationRequestDTO extends BaseRequestDTO{
    private Long skipRows;
    private Long takeRows;
    private Boolean requireTotalCount;
    private Map<String, String> loadOptions;
    private Boolean exportingData;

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

    public Map<String, String> getLoadOptions() {
        return loadOptions;
    }

    public void setLoadOptions(Map<String, String> loadOptions) {
        this.loadOptions = loadOptions;
    }

    public Boolean getExportingData() {
        return exportingData;
    }

    public void setExportingData(Boolean exportingData) {
        this.exportingData = exportingData;
    }
}

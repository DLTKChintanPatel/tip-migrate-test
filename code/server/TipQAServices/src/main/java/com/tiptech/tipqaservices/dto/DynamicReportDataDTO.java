package com.tiptech.tipqaservices.dto;

import java.util.Map;

public class DynamicReportDataDTO {
    private Map<String, Object> rowData;

    public DynamicReportDataDTO() {}

    public DynamicReportDataDTO(Map<String, Object> rowData) {
        this.rowData = rowData;
    }

    public Map<String, Object> getRowData() {
        return rowData;
    }

    public void setRowData(Map<String, Object> rowData) {
        this.rowData = rowData;
    }

    public Object getFieldValue(String fieldName) {
        return rowData != null ? rowData.get(fieldName) : null;
    }
}
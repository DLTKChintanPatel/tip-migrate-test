package com.tiptech.tipqaservices.dto;

public class DynamicReportColumnDTO {
    private String fieldName;
    private String columnHeader;
    private String dataType;
    private Integer columnWidth;
    private String alignment;
    private Boolean visible;

    public DynamicReportColumnDTO() {}

    public DynamicReportColumnDTO(String fieldName, String columnHeader, String dataType) {
        this.fieldName = fieldName;
        this.columnHeader = columnHeader;
        this.dataType = dataType;
        this.visible = true;
    }

    public String getFieldName() {
        return fieldName;
    }

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }

    public String getColumnHeader() {
        return columnHeader;
    }

    public void setColumnHeader(String columnHeader) {
        this.columnHeader = columnHeader;
    }

    public String getDataType() {
        return dataType;
    }

    public void setDataType(String dataType) {
        this.dataType = dataType;
    }

    public Integer getColumnWidth() {
        return columnWidth;
    }

    public void setColumnWidth(Integer columnWidth) {
        this.columnWidth = columnWidth;
    }

    public String getAlignment() {
        return alignment;
    }

    public void setAlignment(String alignment) {
        this.alignment = alignment;
    }

    public Boolean getVisible() {
        return visible;
    }

    public void setVisible(Boolean visible) {
        this.visible = visible;
    }
}
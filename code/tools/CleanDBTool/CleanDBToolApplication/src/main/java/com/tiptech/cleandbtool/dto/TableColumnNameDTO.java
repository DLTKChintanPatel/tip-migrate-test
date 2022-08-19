package com.tiptech.cleandbtool.dto;

import java.util.List;

public class TableColumnNameDTO {
    private String tableName;
    private List<String> columnNames;

    public String getTableName() {
        return tableName;
    }

    public void setTableName(String tableName) {
        this.tableName = tableName;
    }

    public List<String> getColumnNames() {
        return columnNames;
    }

    public void setColumnNames(List<String> columnNames) {
        this.columnNames = columnNames;
    }
}
